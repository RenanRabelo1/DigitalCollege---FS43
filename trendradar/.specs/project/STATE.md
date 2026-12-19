# Estado do projeto

_Atualizado: 2026-12-19_

## Decisões técnicas
- D1: Blocos da v1 = KPIs de sinais do algoritmo, trends do nicho, áudios em alta, seus Reels por desempenho, gráfico de alcance semanal. Motivo: são os sinais que o algoritmo pesa hoje (retenção, envios, originalidade); hashtags rebaixadas.
- D2: Gráfico em CSS puro (barras com `--valor`), sem biblioteca. JS só precisa trocar a variável.
- D3: Ganchos para o JS via `id` (containers) e `data-*` (valores), nunca por classe de estilo.
- D4: Cadastro (CRUD) é de posts/Reels do criador; os KPIs do dashboard passam a vir deles. Persistência: localStorage (sem backend).
- D5: Motion só em CSS, seguindo a seção Animation do guia de design do Kernel: tokens de duração/easing em :root, só transform/opacity, stagger 40ms, saída mais curta que a entrada, prefers-reduced-motion zera tudo. O JS só liga classes (entrando, saindo, visivel, editando).
- D6: Login é só front-end (trabalho acadêmico). Não é seguro; num sistema real a senha é validada no servidor.

## Bloqueios
- Nenhum.

## Ideias adiadas
- Melhores horários para postar (heatmap).
- Modo claro.
- Comparar com concorrentes.

## Sessão atual
- M1–M3 entregues (dashboard, wireframe, login, posts). Próximo: usuário escreve o script.js (M4–M6).
