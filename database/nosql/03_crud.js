// =====================================================================
// APD4 - Operações CRUD sobre a coleção "demandas" (módulo de demandas da ITES)
// Pré-requisito: 01_modelagem.js e 02_seed.js. Reexecutável: ao final a
// coleção volta às 30 demandas da carga inicial.
// Executar:  mongosh "<uri>" --file database/nosql/03_crud.js
// =====================================================================
const bd = db.getSiblingDB('ites_nosql');
function secao(t) { print('\n=== ' + t + ' ==='); }
function verificar(ok, msg) { if (!ok) throw new Error('FALHA: ' + msg); print('  [ok] ' + msg); }
function esperarErro(fn, trecho, msg) {
  try { fn(); } catch (e) {
    verificar(String(e.message).includes(trecho) || e.code === 121 || e.code === 11000, msg + ' -> ' + String(e.message).slice(0, 80));
    return;
  }
  throw new Error('FALHA: esperava erro em: ' + msg);
}
// Regra equivalente ao gatilho transition_guard (APD2).
const TRANSICOES = {
  'Pendente': ['Aceita para atendimento', 'Recusada', 'Cancelada'],
  'Aceita para atendimento': ['Em atendimento', 'Cancelada'],
  'Em atendimento': ['Concluída', 'Cancelada'],
};
// Equivalente ao procedimento transition_demand: a atualização de UM documento é
// atômica, então situação e histórico mudam juntos.
function transicionarDemanda(codigo, responsavel, nova, justificativa, nota) {
  if (!justificativa || !justificativa.trim()) throw new Error('justificativa obrigatória');
  const atual = bd.demandas.findOne({ codigo: codigo }, { situacao: 1 });
  if (!atual) throw new Error('demanda não encontrada');
  if (atual.situacao === nova) throw new Error('a demanda já está nessa situação');
  if (!(TRANSICOES[atual.situacao] || []).includes(nova)) throw new Error('transição de demanda inválida: ' + atual.situacao + ' -> ' + nova);
  if (nova === 'Concluída' && !(nota || '').trim()) throw new Error('nota de conclusão obrigatória');
  const agora = new Date();
  const set = { situacao: nova, atualizado_em: agora };
  if (nova === 'Concluída') set.nota_conclusao = nota.trim();
  const r = bd.demandas.updateOne({ codigo: codigo, situacao: atual.situacao }, {
    $set: set,
    $push: { historico: { responsavel: responsavel, situacao_anterior: atual.situacao, situacao_nova: nova, justificativa: justificativa.trim(), ocorrido_em: agora } },
  });
  if (r.modifiedCount !== 1) throw new Error('a situação foi alterada por outra operação; tente novamente');
}
const EQUIPE = { usuario_id: 26, nome: 'Helena Coutinho Prado' };
bd.demandas.deleteMany({ codigo: 'ITES-00000031' });

// ---- CREATE ----
secao('CREATE 1: insertOne - nova demanda com solicitante e organização embutidos');
const novo = bd.demandas.insertOne({
  codigo: 'ITES-00000031',
  solicitante: { usuario_id: 3, nome: 'Juliana Rocha Lima', email: 'pessoa03@example.invalid', whatsapp: '(21) 98211-1789' },
  organizacao: { organizacao_id: 4, nome: 'Rede de Costura Solidária', setor_economico: 'artesanato', email_contato: 'contato04@example.invalid' },
  condicao: 'GROUP', condicao_outra: null, servico: 'comercialização',
  descricao: 'Apoio para montar um ponto de venda coletiva de peças de costura na feira do bairro.',
  urgencia: 'HIGH', situacao: 'Pendente', nota_conclusao: null, historico: [],
  criado_em: new Date(), atualizado_em: new Date(),
});
verificar(novo.acknowledged === true, 'documento ITES-00000031 inserido');
verificar(bd.demandas.countDocuments() === 31, 'coleção passou a ter 31 demandas');

secao('CREATE 2: validador rejeita descrição curta (CHECK length >= 10)');
esperarErro(() => bd.demandas.insertOne({ codigo: 'ITES-00000099',
  solicitante: { usuario_id: 1, nome: 'Ana Paula Ferreira', email: 'pessoa01@example.invalid' },
  condicao: 'GROUP', servico: 'formação', descricao: 'curta', urgencia: 'LOW', situacao: 'Pendente',
  historico: [], criado_em: new Date(), atualizado_em: new Date() }), 'validation', 'descrição de 5 caracteres recusada');

secao('CREATE 3: índice único rejeita código duplicado (UNIQUE demands.code)');
esperarErro(() => bd.demandas.insertOne({ codigo: 'ITES-00000031',
  solicitante: { usuario_id: 1, nome: 'Ana Paula Ferreira', email: 'pessoa01@example.invalid' },
  condicao: 'GROUP', servico: 'formação', descricao: 'Descrição com tamanho suficiente.', urgencia: 'LOW', situacao: 'Pendente',
  historico: [], criado_em: new Date(), atualizado_em: new Date() }), 'E11000', 'código repetido recusado');

// ---- READ ----
secao('READ 1: findOne por código - demanda completa sem JOIN');
const d1 = bd.demandas.findOne({ codigo: 'ITES-00000002' });
printjson({ codigo: d1.codigo, solicitante: d1.solicitante.nome, organizacao: d1.organizacao.nome, situacao: d1.situacao, eventos: d1.historico.length });
verificar(d1.historico.length === 1, 'histórico de decisões veio embutido');

secao('READ 2: fila de triagem - pendentes, mais recentes primeiro (A1)');
bd.demandas.find({ situacao: 'Pendente' }, { _id: 0, codigo: 1, servico: 1, urgencia: 1 }).sort({ criado_em: -1 }).limit(5)
  .forEach((d) => print('  ' + d.codigo + ' | ' + d.servico + ' | ' + d.urgencia));

secao('READ 3: urgência alta ainda não encerrada (A2)');
const altas = bd.demandas.find({ urgencia: 'HIGH', situacao: { $nin: ['Concluída', 'Recusada', 'Cancelada'] } }, { _id: 0, codigo: 1, situacao: 1 }).sort({ codigo: 1 }).toArray();
altas.forEach((d) => print('  ' + d.codigo + ' | ' + d.situacao));
verificar(altas.length > 0, altas.length + ' demandas de urgência alta em aberto');

secao('READ 4: sem organização ou condição "outros" (A4)');
const atencao = bd.demandas.countDocuments({ $or: [{ organizacao: null }, { condicao: 'OTHER' }] });
verificar(atencao > 0, atencao + ' demandas exigem atenção na triagem');

secao('READ 5: busca textual (índice text, português)');
const achados = bd.demandas.find({ $text: { $search: 'feira venda' } }, { _id: 0, codigo: 1, descricao: 1, score: { $meta: 'textScore' } })
  .sort({ score: { $meta: 'textScore' } }).limit(3).toArray();
achados.forEach((d) => print('  ' + d.codigo + ' | ' + d.descricao));
verificar(achados.length > 0, 'busca por "feira venda" retornou resultados');

secao('READ 6: filtro em subdocumento - organizações de artesanato');
const artes = bd.demandas.countDocuments({ 'organizacao.setor_economico': 'artesanato' });
verificar(artes > 0, artes + ' demandas de organizações do setor artesanato');

// ---- UPDATE ----
secao('UPDATE 1: updateOne ($set) - observação de revisão');
const u1 = bd.demandas.updateOne({ codigo: 'ITES-00000031' }, { $set: { notas_revisao: 'Priorizar: feira acontece no próximo sábado.', atualizado_em: new Date() } });
verificar(u1.matchedCount === 1 && u1.modifiedCount === 1, 'campo notas_revisao adicionado');

secao('UPDATE 2: transição inválida recusada (Pendente -> Concluída)');
esperarErro(() => transicionarDemanda('ITES-00000031', EQUIPE, 'Concluída', 'Tentativa de pular etapas', 'nota'), 'transição de demanda inválida', 'salto de etapa bloqueado');

secao('UPDATE 3: fluxo válido - aceitar, iniciar e concluir ($set + $push)');
transicionarDemanda('ITES-00000031', EQUIPE, 'Aceita para atendimento', 'Demanda alinhada às linhas de atuação da ITES.');
transicionarDemanda('ITES-00000031', EQUIPE, 'Em atendimento', 'Equipe definida e atendimento iniciado.');
esperarErro(() => transicionarDemanda('ITES-00000031', EQUIPE, 'Concluída', 'Encerrando atendimento', '   '), 'nota de conclusão obrigatória', 'conclusão sem nota recusada');
transicionarDemanda('ITES-00000031', EQUIPE, 'Concluída', 'Ações previstas realizadas.', 'Ponto de venda coletiva montado e em funcionamento.');
const d31 = bd.demandas.findOne({ codigo: 'ITES-00000031' });
verificar(d31.situacao === 'Concluída' && d31.historico.length === 3, 'situação Concluída com 3 eventos no histórico');
d31.historico.forEach((e) => print('  ' + e.situacao_anterior + ' -> ' + e.situacao_nova + ' | ' + e.justificativa));

secao('UPDATE 4: updateMany - elevar urgência das pendentes de agricultura e artesanato');
const filtro = { situacao: 'Pendente', urgencia: 'MEDIUM', 'organizacao.setor_economico': { $in: ['agricultura', 'artesanato'] } };
const alvo = bd.demandas.find(filtro, { urgencia: 1, atualizado_em: 1 }).toArray();
const u4 = bd.demandas.updateMany(filtro, { $set: { urgencia: 'HIGH', atualizado_em: new Date() } });
verificar(alvo.length > 0 && u4.modifiedCount === alvo.length, u4.modifiedCount + ' documento(s) atualizado(s) em lote');
bd.demandas.bulkWrite(alvo.map((d) => ({ updateOne: { filter: { _id: d._id }, update: { $set: { urgencia: d.urgencia, atualizado_em: d.atualizado_em } } } })));
verificar(bd.demandas.countDocuments(filtro) === alvo.length, 'valores originais restaurados (bulkWrite)');

secao('UPDATE 5: operador posicional - corrigir nome do responsável em um evento');
const u5 = bd.demandas.updateOne({ codigo: 'ITES-00000031', 'historico.situacao_nova': 'Em atendimento' }, { $set: { 'historico.$.responsavel.nome': 'Helena C. Prado' } });
verificar(u5.modifiedCount === 1, 'elemento do array historico alterado pelo operador $');

// ---- DELETE ----
secao('DELETE 1: deleteOne - remover a demanda de teste');
verificar(bd.demandas.deleteOne({ codigo: 'ITES-00000031' }).deletedCount === 1, 'demanda ITES-00000031 excluída');
secao('DELETE 2: código inexistente');
verificar(bd.demandas.deleteOne({ codigo: 'ITES-99999999' }).deletedCount === 0, 'deletedCount = 0');
verificar(bd.demandas.countDocuments() === 30, 'coleção voltou às 30 demandas da carga inicial');
print('\nCRUD concluído sem falhas.');
