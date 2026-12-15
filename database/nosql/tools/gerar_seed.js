// Gera database/nosql/02_seed.js a partir dos MESMOS dados fictícios do seed
// relacional da APD1 (database/coursework/02_seed.sql), reaplicando suas regras
// de geração. Uso (na raiz do repositório):  node database/nosql/tools/gerar_seed.js
'use strict';
const fs = require('fs');
const path = require('path');
const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'coursework', '02_seed.sql'), 'utf8');

function arrayAntes(marcador) {
  const fim = sql.indexOf(marcador);
  if (fim < 0) throw new Error('marcador não encontrado: ' + marcador);
  const ini = sql.lastIndexOf('ARRAY[', fim);
  const corpo = sql.slice(ini + 'ARRAY['.length, fim);
  return [...corpo.matchAll(/'((?:[^']|'')*)'/g)].map((m) => m[1].replace(/''/g, "'"));
}
const nomesUsuarios = arrayAntes(")[n],\n       'pessoa'");
const nomesOrgs = arrayAntes(")[n],\n       (ARRAY['artesanato'");
const descricoes = arrayAntes(")[n],\n       (ARRAY['LOW'");
if (nomesUsuarios.length !== 30 || nomesOrgs.length !== 20 || descricoes.length !== 30) {
  throw new Error('extração inesperada: ' + [nomesUsuarios.length, nomesOrgs.length, descricoes.length]);
}
const setores = ['artesanato', 'agricultura', 'cultura', 'alimentação', 'serviços'];
const servicos = ['formação', 'comunicação', 'comercialização', 'apoio administrativo', 'parceria'];
const urgencias = ['LOW', 'MEDIUM', 'HIGH'];
const situacoes = ['Pendente', 'Aceita para atendimento', 'Em atendimento', 'Concluída', 'Recusada', 'Cancelada'];
const condicoes = { 0: 'OTHER', 1: 'GROUP', 2: 'FORUM', 3: 'PARTNER' };
const pad = (v, n) => String(v).padStart(n, '0');
const usuario = (n) => ({ usuario_id: n, nome: nomesUsuarios[n - 1], email: `pessoa${pad(n, 2)}@example.invalid`,
  whatsapp: `(21) 9${8100 + n * 37}-${pad(1000 + ((n * 263) % 9000), 4)}` });
const organizacao = (n) => ({ organizacao_id: n, nome: nomesOrgs[n - 1], setor_economico: setores[n % 5],
  email_contato: `contato${pad(n, 2)}@example.invalid` });
const evento = {
  'Aceita para atendimento': ['Pendente', 'Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.'],
  'Em atendimento': ['Aceita para atendimento', 'Equipe definida e plano de atendimento iniciado com o grupo.'],
  'Concluída': ['Em atendimento', 'Ações previstas realizadas e resultados registrados.'],
  'Recusada': ['Pendente', 'Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.'],
  'Cancelada': ['Pendente', 'Cancelada a pedido do solicitante antes do início do atendimento.'],
};
const base = Date.UTC(2026, 9, 1, 12, 0, 0), dia = 86400000, hora = 3600000;
const docs = [];
for (let n = 1; n <= 30; n++) {
  const situacao = situacoes[(n - 1) % 6];
  const criado = base + (n - 1) * dia;
  const doc = {
    codigo: `ITES-${pad(n, 8)}`, demanda_id_relacional: n,
    solicitante: usuario(((n - 1) % 25) + 1),
    organizacao: n % 7 === 0 ? null : organizacao(((n - 1) % 20) + 1),
    condicao: condicoes[n % 4], condicao_outra: n % 4 === 0 ? 'Representante comunitário' : null,
    servico: servicos[n % 5], descricao: descricoes[n - 1], urgencia: urgencias[n % 3], situacao,
    nota_conclusao: (n - 1) % 6 === 3 ? 'Atendimento concluído: ações realizadas e resultados registrados com o grupo.' : null,
    historico: [], criado_em: criado, atualizado_em: criado,
  };
  if (situacao !== 'Pendente') {
    const [anterior, justificativa] = evento[situacao];
    doc.historico.push({ responsavel: { usuario_id: 26, nome: nomesUsuarios[25] }, situacao_anterior: anterior,
      situacao_nova: situacao, justificativa, ocorrido_em: criado + hora });
    doc.atualizado_em = criado + hora;
  }
  docs.push(doc);
}
const json = JSON.stringify(docs, null, 2).replace(/"(criado_em|atualizado_em|ocorrido_em)": (\d+)/g,
  (_, k, v) => `"${k}": new Date("${new Date(Number(v)).toISOString()}")`);
fs.writeFileSync(path.join(__dirname, '..', '02_seed.js'), `// =====================================================================
// APD4 - Carga inicial da coleção "demandas" (30 documentos).
// ARQUIVO GERADO por tools/gerar_seed.js a partir de database/coursework/02_seed.sql.
// Regenere com:  node database/nosql/tools/gerar_seed.js
// Executar:  mongosh "<uri>" --file database/nosql/02_seed.js
// =====================================================================
const bd = db.getSiblingDB('ites_nosql');
const documentos = ${json};
bd.demandas.deleteMany({});
const resultado = bd.demandas.insertMany(documentos);
print('Documentos inseridos em demandas: ' + Object.keys(resultado.insertedIds).length);
print('Total na coleção: ' + bd.demandas.countDocuments());
`);
console.log('02_seed.js gerado com', docs.length, 'documentos');
