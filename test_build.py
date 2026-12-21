import csv
import hashlib
import json
import unittest

from build import ROOT, SOURCE, WINDOWS, select, summarize


class Checks(unittest.TestCase):
    def test_snapshot(self):
        self.assertEqual(hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
                         'd3df3dbe059d4fff8f0436c45820c0ad04a81257ff02a4fcc449d37e6feabb99')
        with SOURCE.open(encoding='utf-8-sig') as stream:
            rows = list(csv.DictReader(stream))
        self.assertEqual(len(rows), 12307)
        for end, n, groups, lead in zip(WINDOWS, [26, 24], [148, 146], [6, 5]):
            events = select(rows, end)
            ranking = summarize(events)
            self.assertEqual(len(events), 184)
            self.assertEqual(len(ranking), groups)
            self.assertEqual(sum(g['count'] for g in ranking), 184)
            self.assertEqual((ranking[0]['road'], ranking[0]['count']), ('SP342', lead))
            sp = [g for g in ranking if g['road']=='SP300']
            self.assertEqual(sum(g['count'] for g in sp), n)
            self.assertEqual([sp[0][k] for k in ('km','direction','count','days')], [460,'LESTE',3,3])

    def test_filters_boundaries_duplicates(self):
        row = dict(ID='a', RODOVIA='sp300 ', SENTIDO='Leste', MUNICIPIO='X',
                   KM='4,999', DATA_INICIO='2025-12-11', EVENTO=' alagamento', INTERDICAO='COM INTERDICAO')
        rows = [row, row, dict(row, ID='b', KM='5'), dict(row, ID='c', SENTIDO='OESTE'),
                dict(row, ID='d', DATA_INICIO=WINDOWS[0]), dict(row, ID='e', DATA_INICIO='2025-12-10'),
                dict(row, ID='f', EVENTO='EROSAO'), dict(row, ID='g', INTERDICAO='SEM INTERDICAO')]
        result = summarize(select(rows, WINDOWS[0]))
        self.assertEqual([(g['km'],g['direction'],g['count']) for g in result],
                         [(0,'LESTE',1),(0,'OESTE',1),(5,'LESTE',1)])
        for bad in [dict(row, KM='6'), dict(row, ID=''), dict(row, KM='-1')]:
            with self.assertRaises(ValueError):
                select([row, bad], WINDOWS[0])

    def test_model(self):
        model = json.loads((ROOT/'powerbi/ViaChuva.SemanticModel/model.bim').read_bytes())
        tables = model['model']['tables']
        self.assertEqual(len(tables), 4)
        for table in tables:
            expression = table['partitions'][0]['source']['expression']
            self.assertEqual(len(expression), 7)
            self.assertIn('SP300' if table['name'].startswith('SP300') else 'SP342', expression[1])
