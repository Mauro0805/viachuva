# ViaChuva

**[Open the interactive demo](https://mauro0805.github.io/viachuva/)** · Select **PT-BR** to switch languages in place.

[Português](#português)

## English

**Where did floods interrupt traffic most often on São Paulo concession roads?** The busiest road by total IDs was SP-300. The leading directional segment was on SP-342 in São João da Boa Vista.

### 11 Dec 2025 through 10 Dec 2026

184 distinct IDs across 148 directional segments. SP-300 had 26 IDs. Its three leading records all point to km 461 in Promissão, on three different dates.

| Road | Km, upper bound excluded | Direction | IDs | Dates |
|---|---|---|---:|---:|
| SP-342 | 225–230 | East | 6 | 4 |
| SP-250 | 50–55 | East | 4 | 4 |
| SP-270 | 10–15 | East | 4 | 3 |
| SP-270 | 555–560 | West | 3 | 3 |
| SP-300 | 460–465 | East | 3 | 3 |

Three SP-342 IDs started on 23 Feb 2026. IDs can reflect the same storm. Seven segments had at least three IDs. Inspect the [full ranking](docs/segments.csv) for ties.

### Reproduce

1. Download or clone the repository. Open [docs/index.html](docs/index.html) locally. Choose SP-300 and expand the first row to inspect the source IDs.
2. With Python 3.10+ run `python build.py`, then `python -m unittest -v`. No paid API or external Python packages required.
3. Open [ViaChuva.pbip](powerbi/ViaChuva.pbip) in Power BI Desktop with PBIP/PBIR support and refresh. Each page has a network and SP-300 table. Rebuild in Python before refreshing to change the embedded rows. Source direction labels remain in Portuguese. Desktop rendering is pending verification.

Both periods use the **21 Dec 2026** file from [ARTESP](https://dadosabertos.artesp.sp.gov.br/dataset/ocorrencias/resource/0eafd37e-8bcd-46ce-9c60-65f4858e3831) · [CSV](https://dadosabertos.artesp.sp.gov.br/dataset/0cfcb8a4-1d24-46e3-afe4-ad10ae16e57f/resource/0eafd37e-8bcd-46ce-9c60-65f4858e3831/download/alagamento_erosao_talude.csv) · [Terms / Termos](https://dadosabertos.artesp.sp.gov.br/terms). The first period reconstructs the requested dates. The original 11 Dec file was unavailable for comparison. The second period (21 Dec 2025 through 20 Dec 2026) has 184 IDs, 146 segments and 24 SP-300 IDs. Never sum overlapping periods.

[Method](DECISIONS.md) · [Acceptance](REQUIREMENTS.md) · [Next steps](PLANS.md). Counts support inspection planning. Traffic exposure, reporting coverage and rainfall are uncontrolled, so these results cannot establish risk or predict closures.

## Português

**[Abrir a demonstração interativa](https://mauro0805.github.io/viachuva/)** · Selecione **PT-BR** para ver o painel em português na mesma página.

**Onde os alagamentos mais interromperam o tráfego nas rodovias concedidas de São Paulo?** A SP-300 liderou em IDs por rodovia. O trecho com mais registros ficou na SP-342, em São João da Boa Vista.

### 11/12/2025 a 10/12/2026

Foram 184 IDs distintos em 148 combinações de trecho e sentido. A SP-300 teve 26 IDs. Os três registros de seu trecho líder apontam para o km 461 em Promissão, em três datas diferentes.

| Rodovia | Km, limite superior excluído | Sentido | IDs | Datas |
|---|---|---|---:|---:|
| SP-342 | 225–230 | Leste | 6 | 4 |
| SP-250 | 50–55 | Leste | 4 | 4 |
| SP-270 | 10–15 | Leste | 4 | 3 |
| SP-270 | 555–560 | Oeste | 3 | 3 |
| SP-300 | 460–465 | Leste | 3 | 3 |

Três IDs da SP-342 começaram em 23/02/2026. Uma mesma chuva pode gerar vários IDs. Sete trechos tiveram ao menos três IDs. Consulte os empates no [ranking completo](docs/segments.csv).

### Como reproduzir

1. Baixe ou clone o repositório. Abra [docs/index.html](docs/index.html) localmente. Escolha SP-300 e expanda a primeira linha para consultar os IDs de origem.
2. Com Python 3.10+, execute `python build.py` e depois `python -m unittest -v`. Dispensa API paga e pacotes externos de Python.
3. Abra [ViaChuva.pbip](powerbi/ViaChuva.pbip) no Power BI Desktop com suporte a PBIP/PBIR e atualize. Cada página traz uma tabela geral e outra da SP-300. Para mudar os dados incorporados, gere o projeto novamente em Python antes de atualizar. Os sentidos preservam o português da fonte. A renderização no Desktop aguarda validação.

Os dois períodos usam o arquivo de **21/12/2026** da [ARTESP](https://dadosabertos.artesp.sp.gov.br/dataset/ocorrencias/resource/0eafd37e-8bcd-46ce-9c60-65f4858e3831) · [CSV](https://dadosabertos.artesp.sp.gov.br/dataset/0cfcb8a4-1d24-46e3-afe4-ad10ae16e57f/resource/0eafd37e-8bcd-46ce-9c60-65f4858e3831/download/alagamento_erosao_talude.csv) · [Terms / Termos](https://dadosabertos.artesp.sp.gov.br/terms). O primeiro reconstrói as datas solicitadas. O arquivo original de 11/12 não estava disponível para comparação. O segundo período (21/12/2025 a 20/12/2026) tem 184 IDs, 146 trechos e 24 IDs da SP-300. Os períodos se sobrepõem e não devem ser somados.

[Método](DECISIONS.md) · [Aceite](REQUIREMENTS.md) · [Próximos passos](PLANS.md). As contagens orientam investigações. Sem controlar o volume de tráfego, a cobertura dos registros e as chuvas, não se pode estimar risco nem prever interdições.
