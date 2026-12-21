"""Export four offline Power BI tables and two report pages from the ranked CSV."""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).parent / 'powerbi'
BASE = 'https://developer.microsoft.com/json-schemas/fabric/item/'
REPORT = 'ViaChuva.Report/definition/'
MODEL = 'ViaChuva.SemanticModel/'
FIELDS = ['Rank', 'Road', 'Km range', 'Direction', 'Municipality', 'IDs', 'Days', 'Frequency']


def save(path, schema, **values):
    file = ROOT / path
    file.parent.mkdir(parents=True, exist_ok=True)
    obj = {'$schema': BASE.replace('/item/', '/pbip/' if schema.startswith('pbip') else '/item/') + schema + '/schema.json', **values} if schema else values
    file.write_text(json.dumps(obj, indent=2, ensure_ascii=False)+'\n', encoding='utf8', newline='\n')


def column(table, name):
    return {'Column': {'Expression': {'SourceRef': {'Entity': table}}, 'Property': name}}


def make_table(name, rows, cities):
    columns = []
    for field in FIELDS:
        dtype = 'int64' if field in ('Rank', 'IDs', 'Days') else 'string'
        columns.append(dict(name=field, sourceColumn=field, dataType=dtype, summarizeBy='none'))
    lines = []
    for i, row in enumerate(rows, 1):
        km = int(row['FromKm'])
        road, direction = row['Road'], row['Direction']
        values = [i, road, f'{km} – <{km+5}', direction, cities[road, km, direction],
                  int(row['IDs']), int(row['Days']), '█' * int(row['IDs'])]
        lines.append('{' + ', '.join(json.dumps(v, ensure_ascii=False) for v in values) + '}')
    expression = '#table({' + ', '.join(map(json.dumps, FIELDS)) + '}, {\n' + ',\n'.join(lines) + '\n})'
    partition = dict(name=name, mode='import', source=dict(type='m', expression=expression.splitlines()))
    return dict(name=name, columns=columns, partitions=[partition])


def make_visual(page, name, y, title):
    projections = [dict(field=column(name, f), queryRef=name+'.'+f) for f in FIELDS]
    query = dict(queryState={'Values': {'projections': projections}},
                 sortDefinition={'sort': [dict(field=column(name, 'Rank'), direction='Ascending')]})
    props = {k: {'expr': {'Literal': {'Value': v}}} for k, v in
             [('show', 'true'), ('text', "'"+title+"'"), ('fontSize', '15D')]}
    visual = dict(visualType='tableEx', query=query,
                  visualContainerObjects={'title': [{'properties': props}]})
    save(REPORT+f'pages/{page}/visuals/{name}/visual.json',
         'report/definition/visualContainer/2.1.0', name=name, visual=visual,
         position=dict(x=20, y=y, width=860, height=245, z=y, tabOrder=y))


def export(data):
    save('ViaChuva.pbip', 'pbipProperties/1.0.0', version='1.0',
         artifacts=[{'report': {'path': 'ViaChuva.Report'}}], settings={'enableAutoRecovery': True})
    save(MODEL+'definition.pbism', 'semanticModel/definitionProperties/1.0.0', version='1.0', settings={})
    save('ViaChuva.Report/definition.pbir', 'report/definitionProperties/2.0.0',
         version='4.0', datasetReference={'byPath': {'path': '../ViaChuva.SemanticModel'}})
    save(REPORT+'version.json', 'report/definition/versionMetadata/1.0.0', version='2.0.0')
    theme = dict(name='CY24SU10', reportVersionAtImport='5.59',
                 type='SharedResources')
    save(REPORT+'report.json', 'report/definition/report/2.1.0', themeCollection={'baseTheme': theme})
    with (ROOT.parent/'docs/segments.csv').open(encoding='utf-8-sig') as stream:
        rows = list(csv.DictReader(stream))
    tables, pages = [], []
    for end, groups in data.items():
        page = 'Window'+end.replace('-', '')
        pages.append(page)
        cities = {(g['road'], g['km'], g['direction']): ' / '.join(sorted({r[3] for r in g['records']}))
                  for g in groups}
        period = '2025'+end[4:]+' ≤ date < '+end
        save(REPORT+f'pages/{page}/page.json', 'report/definition/page/2.0.0',
             name=page, displayName=period, displayOption='FitToPage', width=900, height=540)
        for road, label, y in [('', 'All roads', 15), ('SP300', 'SP-300', 280)]:
            name = (road or 'Network')+page
            selected = [r for r in rows if r['EndExclusive']==end and (not road or r['Road']==road)]
            tables.append(make_table(name, selected[:5], cities))
            total = sum(int(r['IDs']) for r in selected)
            make_visual(page, name, y, f'ARTESP  /  Flood closures  •  {label}  •  Top 5 of {len(selected)} segments  •  {total} IDs')
    save(REPORT+'pages/pages.json', 'report/definition/pagesMetadata/1.0.0',
         pageOrder=pages, activePageName=pages[0])
    save(MODEL+'model.bim', None, name='ViaChuva', compatibilityLevel=1567,
         model=dict(culture='en-US', defaultPowerBIDataSourceVersion='powerBI_V3', tables=tables))
