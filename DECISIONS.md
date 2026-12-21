# ViaChuva · Decisions

[Português](#português)

## English

1. Freeze the original download in Git for repeatability. The source SHA-256 in test_build.py guards against silent replacement. Credit ARTESP in each presentation.
2. Use DATA_INICIO in the twelve months before each exclusive cutoff. Require ALAGAMENTO and COM INTERDICAO after trimming and uppercasing. Collapse repeated IDs with identical analysis fields. Stop on conflicting IDs.
3. Group by RODOVIA, SENTIDO and 5 × floor(KM / 5). Sort by IDs and distinct dates descending, then road code, numeric start km and direction ascending. This keeps five rows stable even when the last place is tied.
4. GitHub Pages fits a public portfolio. It can serve main /docs without a backend. The browser reads a frozen extract. Updates require a rebuild. Enabling hosting is a separate decision.
5. Track all ten foundation files, including curated PROMPTS. Ignore local notes, secrets, caches and binary Power BI exports.

## Português

1. Versionar o download original para reproduzir resultados. O SHA-256 em test_build.py detecta substituição silenciosa. Creditar a ARTESP em cada apresentação.
2. Usar DATA_INICIO nos doze meses anteriores ao corte exclusivo. Exigir ALAGAMENTO e COM INTERDICAO após remover espaços externos e converter em maiúsculas. Deduplicar IDs com campos de análise idênticos. Interromper se houver conflito.
3. Agrupar por RODOVIA, SENTIDO e 5 × piso(KM / 5). Ordenar por IDs e datas distintas em ordem decrescente, depois código da via, km inicial numérico e sentido em ordem crescente. Isso mantém cinco linhas estáveis mesmo no empate da última posição.
4. GitHub Pages atende ao portfólio público. Pode servir /docs de main sem servidor de aplicação. O navegador lê um recorte fixo. Atualizações exigem nova geração. A ativação da hospedagem é uma decisão separada.
5. Versionar os dez documentos, incluindo PROMPTS com exemplos revisados. Ignorar notas locais, segredos, caches e exportações binárias do Power BI.
