# ViaChuva · Acceptance criteria

[Português](#português)

## English

- Run `python build.py`, `python -m unittest -v` and `git diff --exit-code -- docs powerbi` against a clean checkout. Expect 12,307 input rows, 184 IDs per window and SP-300 totals of 26 and 24. Verify km 5 starts the next interval and opposite directions stay separate.
- With Playwright and Chromium installed, run `node smoke.cjs`. Check both widths, language changes, filters and the Promissão detail.
- Refresh both Power BI pages and compare all four tables to RankAll or RankRoad ≤ 5 for the selected cutoff and scope. Reject changes hiding provenance or implying risk.

## Português

- Em uma cópia limpa, rode `python build.py`, `python -m unittest -v` e `git diff --exit-code -- docs powerbi`. Espere 12.307 linhas, 184 IDs por janela e totais de 26 e 24 na SP-300. Confirme que o km 5 inicia a próxima faixa e os sentidos ficam separados.
- Com Playwright e Chromium instalados, rode `node smoke.cjs`. Confira as duas larguras, idiomas, filtros e os detalhes de Promissão.
- Atualize as duas páginas do Power BI e compare as quatro tabelas com RankAll ou RankRoad ≤ 5 no corte e escopo selecionados. Rejeite mudanças que ocultem a origem ou sugiram risco.
