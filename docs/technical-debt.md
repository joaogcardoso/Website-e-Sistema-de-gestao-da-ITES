# Dívidas Técnicas

**Projeto:** Portal e Sistema de Gestão da ITES  
**Revisado em:** 17/12/2026  
**Fonte:** documentação versionada do projeto e execução E2E EX02 de 16/12/2026.

Esta página registra dívidas técnicas identificadas no estado atual do repositório. A classificação de intencionalidade é baseada nas evidências disponíveis; quando elas não permitem concluir se a equipe aceitou conscientemente a dívida, isso é indicado para confirmação. “Tratada parcialmente” significa que houve uma ação comprovada, mas ainda resta trabalho.

> **Publicação:** a Wiki do GitHub está desativada neste repositório. Este arquivo (`docs/technical-debt.md`) é a página versionada e pode ser copiado para a Wiki caso ela seja habilitada. Os links das tarefas Kanban devem ser preenchidos pela pessoa responsável pelo quadro após a criação das Issues; não há links de tarefas inventados nesta lista.

## Dívidas pendentes

| ID | Dívida e evidência | Tipo | Intencionalidade | Situação | Tarefa Kanban |
|---|---|---|---|---|---|
| DT-01 | O papel **Gestor de demandas** (`DEMAND_MANAGER`) não tem as permissões necessárias para consultar e decidir demandas. O CT21 recebeu HTTP 403. Evidência: [relatório E2E, falha F01](testes/05-relatorio-de-execucao.md); a causa também está descrita na [migration V23](../server/src/main/resources/db/migration/V23__ites_domain.sql). | Requisitos, autorização e código | **Não intencional**, descoberta durante os testes E2E; confirmar a matriz de permissões esperada com a equipe. | **Pendente** | A criar pela Pessoa B |
| DT-02 | A consulta da fila de demandas sem filtro falha com HTTP 500. O CT25 reproduziu o problema; o filtro “Todas” deixa a tela sem funcionar como esperado. Evidência: [relatório E2E, falha F02](testes/05-relatorio-de-execucao.md). | Código e testes | **Não intencional**, descoberta durante os testes E2E. | **Pendente** | A criar pela Pessoa B |
| DT-03 | Em validações de formulário, entradas compostas apenas por espaços são recusadas pelo servidor, mas a interface apresenta mensagem genérica e não aponta o campo inválido. Evidência: [observação dos CT09 e CT12](testes/05-relatorio-de-execucao.md). | Requisitos, usabilidade e código | **Não intencional**, registrada após a execução dos testes. | **Pendente** | A criar pela Pessoa B |
| DT-04 | O modelo de banco acadêmico (`database/coursework/`) é independente do schema operacional, aplicado pelo Flyway; os modelos ainda não foram reconciliados. O diagrama acadêmico representa apenas 12 tabelas, enquanto a documentação registra 35 tabelas operacionais. Evidência: [documentação técnica do banco](database/technical.md). | Banco de dados, modelagem e documentação | **Intencional**, a separação dos modelos está documentada; a reconciliação continua pendente. | **Pendente** | A criar pela Pessoa B |
| DT-05 | A aplicação ainda utiliza a mesma identidade de banco para executar migrações e operar em runtime. Evidência: [documentação técnica do banco](database/technical.md#administração-permissões-e-integridade--apd3) e [estado de implementação](IMPLEMENTATION_STATUS.md#limitações-e-riscos-conhecidos). | Banco de dados e arquitetura | **A confirmar com a equipe**; a pendência está documentada, mas não há registro da decisão que a aceitou. | **Pendente** | A criar pela Pessoa B |
| DT-06 | O editor principal ainda não gerencia todas as páginas institucionais e operacionais: páginas de autenticação e operação permanecem em rotas React próprias, e o painel de indicadores usa representação separada. Evidência: [gestão de páginas](architecture/unified-pages.md#fronteiras-ainda-existentes). | Arquitetura e requisitos | **Intencional**, a migração gradual por área está documentada; a integração restante não foi concluída. | **Pendente** | A criar pela Pessoa B |
| DT-07 | Não há evidência de implantação em VPS/Dokploy nem de validação de domínio, TLS, backups e restauração no ambiente real. Evidência: [guia de implantação](deployment.md). | Implantação e operação | **A confirmar com a equipe**; a ausência de implantação está documentada, sem justificativa explícita para o adiamento. | **Pendente** | A criar pela Pessoa B |
| DT-08 | A proteção da branch com verificações obrigatórias depende de configuração no GitHub e ainda consta como pendência. Evidência: [estado de implementação](IMPLEMENTATION_STATUS.md#limitações-e-riscos-conhecidos). | Processo e configuração de CI | **A confirmar com a equipe**; a configuração pendente está documentada, mas sua aceitação não está registrada. | **Pendente** | A criar pela Pessoa B |
| DT-09 | Os testes E2E cobrem cinco fluxos principais, mas ainda faltam execuções de navegador documentadas para consulta de respostas, painel e impressão/exportação em PDF. Evidência: [próximos passos](IMPLEMENTATION_STATUS.md#próximos-passos) e [relatório E2E](testes/05-relatorio-de-execucao.md). | Testes | **Intencional**, registrado como próximo passo de validação. | **Pendente** | A criar pela Pessoa B |
| DT-10 | Parte do conteúdo de notícias, eventos, biblioteca e publicações continua estática, sem gestão pelo editor de páginas. Evidência: [auditoria da arquitetura](architecture/audit.md#limites-e-riscos-conhecidos). | Requisitos, arquitetura e código | **A confirmar com a equipe**; a limitação é conhecida, mas não há decisão registrada sobre o escopo dinâmico desse conteúdo. | **Pendente** | A criar pela Pessoa B |
| DT-12 | O relatório em PDF depende da impressão do navegador e não é gerado pelo sistema, o que impede validar e anexar o arquivo automaticamente. Evidência: [estado de implementação](IMPLEMENTATION_STATUS.md#limitações-e-riscos-conhecidos). | Código | **A confirmar com a equipe**; a limitação está documentada, sem decisão registrada sobre a geração no servidor. | **Pendente** | A criar pela Pessoa B |

## Dívida tratada ou reduzida

| ID | Dívida e tratamento comprovado | Tipo | Intencionalidade | Situação | Tarefa Kanban |
|---|---|---|---|---|---|
| DT-11 | A especificação e automação de testes E2E para autenticação, registro e acompanhamento de demandas, análise/decisão e portal público foram adicionadas: há 25 casos documentados, scripts Playwright e integração no GitHub Actions. A EX02 executou os 25 casos; 23 passaram e 2 reprovaram, revelando as DT-01 e DT-02. Portanto, a dívida de ausência de testes foi **reduzida**, mas a cobertura ainda não abrange todos os fluxos. Evidências: [casos de teste](testes/02-casos-de-teste.md), [relatório](testes/05-relatorio-de-execucao.md), [scripts E2E](../e2e/) e [workflow de CI](../.github/workflows/ci.yml). | Testes e documentação | **Não intencional**, tratada após a identificação da lacuna de testes. | **Tratada parcialmente** | A criar pela Pessoa B |

## Critérios para atualizar esta página

- Mude a situação para **Tratada/Paga** somente quando houver evidência verificável, como commit, pull request, teste aprovado ou configuração confirmada.
- Se a solução reduzir, mas não eliminar, a dívida, mantenha **Tratada parcialmente** e descreva o que falta.
- Atualize a coluna **Tarefa Kanban** com o link direto da Issue/cartão assim que a Pessoa B criá-lo.
- Registre novas dívidas encontradas durante revisão, testes ou manutenção; não marque a intencionalidade como confirmada sem evidência ou validação com a equipe.
