# 4. Matriz de rastreabilidade

Relaciona cada requisito aos casos de teste, ao procedimento, ao script automatizado e ao resultado da execução. A coluna **Resultado** deve ser preenchida com o resumo da execução oficial do job `e2e` no GitHub Actions (veja o [relatório de execução](05-relatorio-de-execucao.md)).

| Requisito / critério | CT | Suíte / PT | Script (filtro) | Resultado |
|---|---|---|---|---|
| HU02 / CA01 — login válido e retorno à rota | CT01 | ST01 / PT01 | [`st01-autenticacao.spec.ts`](../../e2e/tests/st01-autenticacao.spec.ts) (`-g CT01`) | |
| HU02 / CA02 — credenciais inválidas | CT02 | ST01 / PT01 | `st01-autenticacao.spec.ts` (`-g CT02`) | |
| HU02 / formato do e-mail (limite) | CT03 | ST01 / PT01 | `st01-autenticacao.spec.ts` (`-g CT03`) | |
| HU02 / senha obrigatória | CT04 | ST01 / PT01 | `st01-autenticacao.spec.ts` (`-g CT04`) | |
| HU02 / CA03 — rota protegida sem sessão | CT05 | ST01 / PT01 | `st01-autenticacao.spec.ts` (`-g CT05`) | |
| HU04 / CA01, CA02, RB01 — código e Pendente | CT06 | ST02 / PT02 | [`st02-registrar-demanda.spec.ts`](../../e2e/tests/st02-registrar-demanda.spec.ts) (`-g CT06`) | |
| HU04 / CA04 — descrição de 9 caracteres | CT07 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT07`) | |
| HU04 / CA01 — descrição de 10 caracteres | CT08 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT08`) | |
| HU04 / CA04 — espaços nas pontas | CT09 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT09`) | |
| HU04 / CA03 — "Outra" sem descrição | CT10 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT10`) | |
| HU04 / CA03 — "Outra" com descrição | CT11 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT11`) | |
| HU04 / CA03, CA04 — "Outra" com espaços | CT12 | ST02 / PT02 | `st02-registrar-demanda.spec.ts` (`-g CT12`) | |
| HU05 / CA01, RB02, RNF03 — só as próprias | CT13 | ST03 / PT03 | [`st03-acompanhar-demandas.spec.ts`](../../e2e/tests/st03-acompanhar-demandas.spec.ts) (`-g CT13`) | |
| HU05 / CA02 — situação e decisão visíveis | CT14 | ST03 / PT03 | `st03-acompanhar-demandas.spec.ts` (`-g CT14`) | |
| HU06 / CA02 — filtro por situação | CT15 | ST04 / PT04 | [`st04-decidir-demanda.spec.ts`](../../e2e/tests/st04-decidir-demanda.spec.ts) (`-g CT15`) | |
| HU07 / CA01, RB04 — aceitar com justificativa | CT16 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT16`) | |
| HU07 / CA04, RB05 — sem justificativa | CT17 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT17`) | |
| HU07 / CA03, CA04 — conclusão sem nota | CT18 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT18`) | |
| HU07 / CA03 — conclusão com nota | CT19 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT19`) | |
| HU06 / CA04, RB08 — solicitante sem permissão | CT20 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT20`) | |
| HU06 / M3 — perfil Gestor de demandas | CT21 | ST04 / PT04 | `st04-decidir-demanda.spec.ts` (`-g CT21`) | |
| HU01 / CA01, CA04 — página inicial publicada | CT22 | ST05 / PT05 | [`st05-portal-publico.spec.ts`](../../e2e/tests/st05-portal-publico.spec.ts) (`-g CT22`) | |
| HU01 / CA03, RNF04 — página não publicada | CT23 | ST05 / PT05 | `st05-portal-publico.spec.ts` (`-g CT23`) | |
| HU01 / CA03 — página inexistente | CT24 | ST05 / PT05 | `st05-portal-publico.spec.ts` (`-g CT24`) | |

Para preencher a coluna Resultado, use "Aprovado" ou "Reprovado" conforme o resumo da execução, com o link da execução no Actions. Exemplo: `EX01: Aprovado ([execução](https://github.com/kauafiuza/Website-e-Sistema-de-gestao-da-ITES/actions/runs/...))`.
