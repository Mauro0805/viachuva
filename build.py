"""Build both fixed ARTESP windows offline. Python 3.10+."""
import csv
import hashlib
import json
from collections import defaultdict
from datetime import date
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).parent
SOURCE = ROOT / 'data/source.csv'
OUT = ROOT / 'docs'
WINDOWS = ['2026-12-11', '2026-12-21']


def select(rows, cutoff):
    end = date.fromisoformat(cutoff)
    start = end.replace(year=end.year - 1)
    events = {}
    for row in rows:
        r = {k: v.strip().upper() for k, v in row.items()}
        if (r['EVENTO'], r['INTERDICAO']) != ('ALAGAMENTO', 'COM INTERDICAO'):
            continue
        day = date.fromisoformat(r['DATA_INICIO'])
        if not start <= day < end:
            continue
        key, road, direction = r['ID'], r['RODOVIA'], r['SENTIDO']
        km = Decimal(r['KM'].replace(',', '.'))
        if not (key and road and direction and km.is_finite() and km >= 0):
            raise ValueError(f'Invalid location or ID: {key}')
        event = (road, int(km // 5) * 5, direction, day.isoformat(), str(km), r['MUNICIPIO'])
        if events.setdefault(key, event) != event:
            raise ValueError(f'Conflicting ID: {key}')
    return events


def summarize(events):
    groups = defaultdict(list)
    for key, (road, km, direction, day, point, city) in events.items():
        groups[road, km, direction].append([day, key, point, city])
    result = []
    for (road, km, direction), records in groups.items():
        result.append(dict(road=road, km=km, direction=direction, count=len(records),
                           days=len({r[0] for r in records}), records=sorted(records)))
    return sorted(result, key=lambda g: (-g['count'], -g['days'], g['road'], g['km'], g['direction']))


def main():
    OUT.mkdir(exist_ok=True)
    with SOURCE.open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    data = {end: summarize(select(rows, end)) for end in WINDOWS}
    (OUT / 'data.js').write_text('const snapshots = ' + json.dumps(data, ensure_ascii=False)
                                 + ';\n', encoding='utf8', newline='\n')
    with (OUT / 'segments.csv').open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f, lineterminator='\n')
        writer.writerow(['EndExclusive', 'Road', 'FromKm', 'ToKmExclusive', 'Direction',
                         'IDs', 'Days', 'RankAll', 'RankRoad'])
        for end, groups in data.items():
            ranks = defaultdict(int)
            for i, g in enumerate(groups, 1):
                ranks[g['road']] += 1
                writer.writerow([end, g['road'], g['km'], g['km']+5, g['direction'],
                                 g['count'], g['days'], i, ranks[g['road']]])
    from powerbi import export
    export(data)
    print('Source SHA256', hashlib.sha256(SOURCE.read_bytes()).hexdigest())
    for end, groups in data.items():
        print(end, len(groups), sorted({g['direction'] for g in groups}))
        print('IDs:', sum(g['count'] for g in groups))


if __name__ == '__main__':
    main()
