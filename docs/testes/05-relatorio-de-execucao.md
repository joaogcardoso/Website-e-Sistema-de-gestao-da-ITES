# 5. Relatório de execução dos testes

## Como o relatório é gerado

A execução oficial (EX01) é feita pelo job `e2e` do GitHub Actions, que sobe a aplicação real em Docker e roda os 24 casos com o Playwright. A cada execução ficam disponíveis:

- **Resumo na página da execução:** aba **Actions** → execução do CI → job `e2e` → *Summary*. Mostra a tabela com aprovados e reprovados.
- **Artefato `relatorio-testes-e2e`:** na mesma página, seção *Artifacts*. Contém:
  - `playwright-report/index.html`: relatório HTML, com passos, duração, erros e capturas de tela de cada caso;
  - `resultados/resultados.json`: resultados em formato de dados;
  - `test-results/`: capturas de tela, trace (`trace.zip`) e vídeo das falhas. O trace abre com `npx playwright show-trace`.

## Dados da execução

| Item | Valor |
|---|---|
| Execução | EX01 |
| Data | _[preencher]_ |
| Responsável | _[preencher]_ |
| Ambiente | GitHub Actions (Ubuntu), aplicação em Docker, navegador Chromium |
| Versão testada | commit _[preencher]_ da branch `main` |
| Link da execução | _[colar o link da execução no Actions]_ |

## Resultados por caso

Preencha a coluna **Obtido** com o resumo do job `e2e`.

| Suíte | CT | Resultado esperado (resumo) | Obtido |
|---|---|---|---|
| ST01 | CT01 | Login válido e retorno a `/demandas` | |
| ST01 | CT02 | Senha incorreta recusada | |
| ST01 | CT03 | E-mail `…@ites.c` rejeitado | |
| ST01 | CT04 | Senha vazia rejeitada | |
| ST01 | CT05 | Área administrativa sem sessão → login | |
| ST02 | CT06 | Demanda válida: código ITES- e Pendente | |
| ST02 | CT07 | Descrição de 9 caracteres bloqueada | |
| ST02 | CT08 | Descrição de 10 caracteres aceita | |
| ST02 | CT09 | 10 caracteres com espaços recusados | |
| ST02 | CT10 | "Outra" sem descrição bloqueada | |
| ST02 | CT11 | "Outra" com descrição aceita | |
| ST02 | CT12 | "Outra" só com espaços recusada | |
| ST03 | CT13 | Só as próprias demandas | |
| ST03 | CT14 | Situação e decisão visíveis | |
| ST04 | CT15 | Filtro por situação | |
| ST04 | CT16 | Aceite com justificativa | |
| ST04 | CT17 | Decisão sem justificativa recusada | |
| ST04 | CT18 | Conclusão sem nota recusada | |
| ST04 | CT19 | Conclusão com nota registrada | |
| ST04 | CT20 | Solicitante sem permissão bloqueado | |
| ST04 | CT21 | Gestor de demandas consulta a fila | |
| ST05 | CT22 | Página inicial publicada exibida | |
| ST05 | CT23 | Página não publicada sem conteúdo | |
| ST05 | CT24 | Página inexistente tratada | |

## Totais

| Executados | Não executados / ignorados | Aprovados | Reprovados | Critério de aceitação |
|---|---|---|---|---|
| _[ ]_ | _[ ]_ | _[ ]_ | _[ ]_ | _[Total / Parcial / Nenhum]_ |

## Falhas identificadas

### F01 — O papel "Gestor de demandas" não tem nenhuma permissão (CT21)

Esta falha foi identificada na análise do código para derivar os casos de teste. O CT21 foi escrito para confirmá-la na execução.

- **Requisito afetado:** M3 do documento da ITES e HU06. O perfil Gestor de demandas deve analisar, aceitar e recusar demandas.
- **Causa:** a migração `server/src/main/resources/db/migration/V23__ites_domain.sql` cria os papéis `DEMAND_MANAGER` (Gestor de demandas) e `COLLABORATOR` (Colaborador), mas só associa permissões ao `ADMINISTRATOR`. Não existe tela nem API para associar permissões a um papel.
- **Efeito:** um usuário com o papel Gestor de demandas abre `/administracao/demandas` e recebe "Você não tem permissão para consultar demandas.". Hoje só o administrador consegue analisar demandas.
- **Correção sugerida:** nova migração que associe ao `DEMAND_MANAGER` as permissões `demands.read`, `demands.review` e `demands.decide`, e as permissões pertinentes ao `COLLABORATOR`.

### Observação de usabilidade (CT09 e CT12)

A tela aceita enviar uma descrição que só tem 10 caracteres por causa de espaços nas pontas, e uma condição "Outra" preenchida só com espaços. O servidor recusa corretamente, mas a mensagem exibida é genérica ("Confira os dados e tente novamente."). Sugestão: validar sem os espaços também na tela e dizer qual campo está errado.
