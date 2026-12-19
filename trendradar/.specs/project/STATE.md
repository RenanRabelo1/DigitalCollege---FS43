# Estado do projeto

_Atualizado: 2026-12-19_

## Decisões técnicas
- D1: Blocos da v1 = KPIs de sinais do algoritmo, trends do nicho, áudios em alta, seus Reels por desempenho, gráfico de alcance semanal. Motivo: são os sinais que o algoritmo pesa hoje (retenção, envios, originalidade); hashtags rebaixadas.
- D2: Gráfico em CSS puro (barras com `--valor`), sem biblioteca. JS só precisa trocar a variável.
- D3: Ganchos para o JS via `id` (containers) e `data-*` (valores), nunca por classe de estilo.

## Bloqueios
- Nenhum.

## Ideias adiadas
- Melhores horários para postar (heatmap).
- Modo claro.
- Comparar com concorrentes.

## Sessão atual
- M1 entregue. Próximo: usuário começa o `script.js` (M2).
