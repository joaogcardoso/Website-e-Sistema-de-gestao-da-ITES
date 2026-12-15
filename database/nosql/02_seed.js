// =====================================================================
// APD4 - Carga inicial da coleção "demandas" (30 documentos).
// ARQUIVO GERADO por tools/gerar_seed.js a partir de database/coursework/02_seed.sql.
// Regenere com:  node database/nosql/tools/gerar_seed.js
// Executar:  mongosh "<uri>" --file database/nosql/02_seed.js
// =====================================================================
const bd = db.getSiblingDB('ites_nosql');
const documentos = [
  {
    "codigo": "ITES-00000001",
    "demanda_id_relacional": 1,
    "solicitante": {
      "usuario_id": 1,
      "nome": "Ana Paula Ferreira",
      "email": "pessoa01@example.invalid",
      "whatsapp": "(21) 98137-1263"
    },
    "organizacao": {
      "organizacao_id": 1,
      "nome": "Coletivo Raízes do Morro",
      "setor_economico": "agricultura",
      "email_contato": "contato01@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "comunicação",
    "descricao": "Criação de identidade visual e perfil nas redes sociais do coletivo.",
    "urgencia": "MEDIUM",
    "situacao": "Pendente",
    "nota_conclusao": null,
    "historico": [],
    "criado_em": new Date("2026-10-01T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-01T12:00:00.000Z")
  },
  {
    "codigo": "ITES-00000002",
    "demanda_id_relacional": 2,
    "solicitante": {
      "usuario_id": 2,
      "nome": "Marcos Vinícius Souza",
      "email": "pessoa02@example.invalid",
      "whatsapp": "(21) 98174-1526"
    },
    "organizacao": {
      "organizacao_id": 2,
      "nome": "Grupo Mãos da Baía",
      "setor_economico": "cultura",
      "email_contato": "contato02@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "comercialização",
    "descricao": "Apoio para participar de feiras e eventos de comercialização em Niterói.",
    "urgencia": "HIGH",
    "situacao": "Aceita para atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Aceita para atendimento",
        "justificativa": "Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.",
        "ocorrido_em": new Date("2026-10-02T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-02T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-02T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000003",
    "demanda_id_relacional": 3,
    "solicitante": {
      "usuario_id": 3,
      "nome": "Juliana Rocha Lima",
      "email": "pessoa03@example.invalid",
      "whatsapp": "(21) 98211-1789"
    },
    "organizacao": {
      "organizacao_id": 3,
      "nome": "Associação Maré Viva",
      "setor_economico": "alimentação",
      "email_contato": "contato03@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "apoio administrativo",
    "descricao": "Orientação para formalização do grupo como associação ou cooperativa.",
    "urgencia": "LOW",
    "situacao": "Em atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Aceita para atendimento",
        "situacao_nova": "Em atendimento",
        "justificativa": "Equipe definida e plano de atendimento iniciado com o grupo.",
        "ocorrido_em": new Date("2026-10-03T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-03T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-03T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000004",
    "demanda_id_relacional": 4,
    "solicitante": {
      "usuario_id": 4,
      "nome": "Carlos Eduardo Martins",
      "email": "pessoa04@example.invalid",
      "whatsapp": "(21) 98248-2052"
    },
    "organizacao": {
      "organizacao_id": 4,
      "nome": "Rede de Costura Solidária",
      "setor_economico": "serviços",
      "email_contato": "contato04@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "parceria",
    "descricao": "Proposta de parceria para atividades de extensão com estudantes do IFRJ.",
    "urgencia": "MEDIUM",
    "situacao": "Concluída",
    "nota_conclusao": "Atendimento concluído: ações realizadas e resultados registrados com o grupo.",
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Em atendimento",
        "situacao_nova": "Concluída",
        "justificativa": "Ações previstas realizadas e resultados registrados.",
        "ocorrido_em": new Date("2026-10-04T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-04T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-04T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000005",
    "demanda_id_relacional": 5,
    "solicitante": {
      "usuario_id": 5,
      "nome": "Fernanda Alves Costa",
      "email": "pessoa05@example.invalid",
      "whatsapp": "(21) 98285-2315"
    },
    "organizacao": {
      "organizacao_id": 5,
      "nome": "Cooperativa Sementes de Itaipu",
      "setor_economico": "artesanato",
      "email_contato": "contato05@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "formação",
    "descricao": "Oficina de gestão de empreendimentos solidários para os integrantes do grupo.",
    "urgencia": "HIGH",
    "situacao": "Recusada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Recusada",
        "justificativa": "Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.",
        "ocorrido_em": new Date("2026-10-05T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-05T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-05T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000006",
    "demanda_id_relacional": 6,
    "solicitante": {
      "usuario_id": 6,
      "nome": "Rafael Nogueira Dias",
      "email": "pessoa06@example.invalid",
      "whatsapp": "(21) 98322-2578"
    },
    "organizacao": {
      "organizacao_id": 6,
      "nome": "Coletivo Cultura em Rede",
      "setor_economico": "agricultura",
      "email_contato": "contato06@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "comunicação",
    "descricao": "Apoio para produzir fotos e textos de divulgação dos produtos artesanais.",
    "urgencia": "LOW",
    "situacao": "Cancelada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Cancelada",
        "justificativa": "Cancelada a pedido do solicitante antes do início do atendimento.",
        "ocorrido_em": new Date("2026-10-06T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-06T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-06T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000007",
    "demanda_id_relacional": 7,
    "solicitante": {
      "usuario_id": 7,
      "nome": "Patrícia Mendes Ribeiro",
      "email": "pessoa07@example.invalid",
      "whatsapp": "(21) 98359-2841"
    },
    "organizacao": null,
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "comercialização",
    "descricao": "Organização de pontos de venda coletiva para os produtos agroecológicos.",
    "urgencia": "MEDIUM",
    "situacao": "Pendente",
    "nota_conclusao": null,
    "historico": [],
    "criado_em": new Date("2026-10-07T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-07T12:00:00.000Z")
  },
  {
    "codigo": "ITES-00000008",
    "demanda_id_relacional": 8,
    "solicitante": {
      "usuario_id": 8,
      "nome": "Lucas Henrique Barbosa",
      "email": "pessoa08@example.invalid",
      "whatsapp": "(21) 98396-3104"
    },
    "organizacao": {
      "organizacao_id": 8,
      "nome": "Associação Artes da Região",
      "setor_economico": "alimentação",
      "email_contato": "contato08@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "apoio administrativo",
    "descricao": "Apoio na elaboração do estatuto e do regimento interno do empreendimento.",
    "urgencia": "HIGH",
    "situacao": "Aceita para atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Aceita para atendimento",
        "justificativa": "Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.",
        "ocorrido_em": new Date("2026-10-08T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-08T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-08T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000009",
    "demanda_id_relacional": 9,
    "solicitante": {
      "usuario_id": 9,
      "nome": "Camila Duarte Pinto",
      "email": "pessoa09@example.invalid",
      "whatsapp": "(21) 98433-3367"
    },
    "organizacao": {
      "organizacao_id": 9,
      "nome": "Rede de Agricultura Urbana",
      "setor_economico": "serviços",
      "email_contato": "contato09@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "parceria",
    "descricao": "Busca de parceria com a prefeitura para uso de espaço da feira municipal.",
    "urgencia": "LOW",
    "situacao": "Em atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Aceita para atendimento",
        "situacao_nova": "Em atendimento",
        "justificativa": "Equipe definida e plano de atendimento iniciado com o grupo.",
        "ocorrido_em": new Date("2026-10-09T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-09T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-09T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000010",
    "demanda_id_relacional": 10,
    "solicitante": {
      "usuario_id": 10,
      "nome": "Thiago Cardoso Freitas",
      "email": "pessoa10@example.invalid",
      "whatsapp": "(21) 98470-3630"
    },
    "organizacao": {
      "organizacao_id": 10,
      "nome": "Cooperativa de Reciclagem Horizonte",
      "setor_economico": "artesanato",
      "email_contato": "contato10@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "formação",
    "descricao": "Formação em precificação justa dos produtos vendidos na feira do bairro.",
    "urgencia": "MEDIUM",
    "situacao": "Concluída",
    "nota_conclusao": "Atendimento concluído: ações realizadas e resultados registrados com o grupo.",
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Em atendimento",
        "situacao_nova": "Concluída",
        "justificativa": "Ações previstas realizadas e resultados registrados.",
        "ocorrido_em": new Date("2026-10-10T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-10T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-10T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000011",
    "demanda_id_relacional": 11,
    "solicitante": {
      "usuario_id": 11,
      "nome": "Mariana Gomes Teixeira",
      "email": "pessoa11@example.invalid",
      "whatsapp": "(21) 98507-3893"
    },
    "organizacao": {
      "organizacao_id": 11,
      "nome": "Coletivo Mulheres da Pesca",
      "setor_economico": "agricultura",
      "email_contato": "contato11@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "comunicação",
    "descricao": "Planejamento de comunicação para divulgar a feira de economia solidária.",
    "urgencia": "HIGH",
    "situacao": "Recusada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Recusada",
        "justificativa": "Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.",
        "ocorrido_em": new Date("2026-10-11T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-11T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-11T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000012",
    "demanda_id_relacional": 12,
    "solicitante": {
      "usuario_id": 12,
      "nome": "Eduardo Lopes Moreira",
      "email": "pessoa12@example.invalid",
      "whatsapp": "(21) 98544-4156"
    },
    "organizacao": {
      "organizacao_id": 12,
      "nome": "Grupo Tecendo Histórias",
      "setor_economico": "cultura",
      "email_contato": "contato12@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "comercialização",
    "descricao": "Estruturação de venda on-line com entrega por cestas semanais.",
    "urgencia": "LOW",
    "situacao": "Cancelada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Cancelada",
        "justificativa": "Cancelada a pedido do solicitante antes do início do atendimento.",
        "ocorrido_em": new Date("2026-10-12T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-12T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-12T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000013",
    "demanda_id_relacional": 13,
    "solicitante": {
      "usuario_id": 13,
      "nome": "Beatriz Carvalho Santos",
      "email": "pessoa13@example.invalid",
      "whatsapp": "(21) 98581-4419"
    },
    "organizacao": {
      "organizacao_id": 13,
      "nome": "Associação Feira Popular",
      "setor_economico": "alimentação",
      "email_contato": "contato13@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "apoio administrativo",
    "descricao": "Organização da documentação para emissão de nota fiscal como MEI.",
    "urgencia": "MEDIUM",
    "situacao": "Pendente",
    "nota_conclusao": null,
    "historico": [],
    "criado_em": new Date("2026-10-13T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-13T12:00:00.000Z")
  },
  {
    "codigo": "ITES-00000014",
    "demanda_id_relacional": 14,
    "solicitante": {
      "usuario_id": 14,
      "nome": "Gustavo Araújo Pereira",
      "email": "pessoa14@example.invalid",
      "whatsapp": "(21) 98618-4682"
    },
    "organizacao": null,
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "parceria",
    "descricao": "Articulação com o fórum regional de economia solidária para ações conjuntas.",
    "urgencia": "HIGH",
    "situacao": "Aceita para atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Aceita para atendimento",
        "justificativa": "Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.",
        "ocorrido_em": new Date("2026-10-14T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-14T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-14T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000015",
    "demanda_id_relacional": 15,
    "solicitante": {
      "usuario_id": 15,
      "nome": "Larissa Monteiro Vieira",
      "email": "pessoa15@example.invalid",
      "whatsapp": "(21) 98655-4945"
    },
    "organizacao": {
      "organizacao_id": 15,
      "nome": "Rede de Alimentação Comunitária",
      "setor_economico": "artesanato",
      "email_contato": "contato15@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "formação",
    "descricao": "Curso introdutório de cooperativismo e autogestão para novos associados.",
    "urgencia": "LOW",
    "situacao": "Em atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Aceita para atendimento",
        "situacao_nova": "Em atendimento",
        "justificativa": "Equipe definida e plano de atendimento iniciado com o grupo.",
        "ocorrido_em": new Date("2026-10-15T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-15T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-15T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000016",
    "demanda_id_relacional": 16,
    "solicitante": {
      "usuario_id": 16,
      "nome": "Diego Fernandes Castro",
      "email": "pessoa16@example.invalid",
      "whatsapp": "(21) 98692-5208"
    },
    "organizacao": {
      "organizacao_id": 16,
      "nome": "Grupo Cerâmica da Costa",
      "setor_economico": "agricultura",
      "email_contato": "contato16@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "comunicação",
    "descricao": "Elaboração de catálogo digital dos produtos para envio por WhatsApp.",
    "urgencia": "MEDIUM",
    "situacao": "Concluída",
    "nota_conclusao": "Atendimento concluído: ações realizadas e resultados registrados com o grupo.",
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Em atendimento",
        "situacao_nova": "Concluída",
        "justificativa": "Ações previstas realizadas e resultados registrados.",
        "ocorrido_em": new Date("2026-10-16T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-16T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-16T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000017",
    "demanda_id_relacional": 17,
    "solicitante": {
      "usuario_id": 17,
      "nome": "Aline Batista Correia",
      "email": "pessoa17@example.invalid",
      "whatsapp": "(21) 98729-5471"
    },
    "organizacao": {
      "organizacao_id": 17,
      "nome": "Cooperativa de Serviços do Leste",
      "setor_economico": "cultura",
      "email_contato": "contato17@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "comercialização",
    "descricao": "Apoio na negociação com restaurantes locais para fornecimento de hortaliças.",
    "urgencia": "HIGH",
    "situacao": "Recusada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Recusada",
        "justificativa": "Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.",
        "ocorrido_em": new Date("2026-10-17T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-17T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-17T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000018",
    "demanda_id_relacional": 18,
    "solicitante": {
      "usuario_id": 18,
      "nome": "Rodrigo Pires Cavalcanti",
      "email": "pessoa18@example.invalid",
      "whatsapp": "(21) 98766-5734"
    },
    "organizacao": {
      "organizacao_id": 18,
      "nome": "Coletivo Memória e Território",
      "setor_economico": "alimentação",
      "email_contato": "contato18@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "apoio administrativo",
    "descricao": "Apoio na prestação de contas de um pequeno projeto financiado por edital.",
    "urgencia": "LOW",
    "situacao": "Cancelada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Cancelada",
        "justificativa": "Cancelada a pedido do solicitante antes do início do atendimento.",
        "ocorrido_em": new Date("2026-10-18T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-18T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-18T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000019",
    "demanda_id_relacional": 19,
    "solicitante": {
      "usuario_id": 19,
      "nome": "Vanessa Lacerda Moura",
      "email": "pessoa19@example.invalid",
      "whatsapp": "(21) 98803-5997"
    },
    "organizacao": {
      "organizacao_id": 19,
      "nome": "Associação Ecos da Serra",
      "setor_economico": "serviços",
      "email_contato": "contato19@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "parceria",
    "descricao": "Parceria para projeto de reciclagem com escolas da rede pública.",
    "urgencia": "MEDIUM",
    "situacao": "Pendente",
    "nota_conclusao": null,
    "historico": [],
    "criado_em": new Date("2026-10-19T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-19T12:00:00.000Z")
  },
  {
    "codigo": "ITES-00000020",
    "demanda_id_relacional": 20,
    "solicitante": {
      "usuario_id": 20,
      "nome": "Felipe Rezende Azevedo",
      "email": "pessoa20@example.invalid",
      "whatsapp": "(21) 98840-6260"
    },
    "organizacao": {
      "organizacao_id": 20,
      "nome": "Rede de Produção Local",
      "setor_economico": "artesanato",
      "email_contato": "contato20@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "formação",
    "descricao": "Capacitação em controle financeiro básico e fluxo de caixa do coletivo.",
    "urgencia": "HIGH",
    "situacao": "Aceita para atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Aceita para atendimento",
        "justificativa": "Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.",
        "ocorrido_em": new Date("2026-10-20T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-20T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-20T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000021",
    "demanda_id_relacional": 21,
    "solicitante": {
      "usuario_id": 21,
      "nome": "Renata Fonseca Brandão",
      "email": "pessoa21@example.invalid",
      "whatsapp": "(21) 98877-6523"
    },
    "organizacao": null,
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "comunicação",
    "descricao": "Produção de vídeo curto apresentando a história e o trabalho do grupo.",
    "urgencia": "LOW",
    "situacao": "Em atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Aceita para atendimento",
        "situacao_nova": "Em atendimento",
        "justificativa": "Equipe definida e plano de atendimento iniciado com o grupo.",
        "ocorrido_em": new Date("2026-10-21T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-21T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-21T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000022",
    "demanda_id_relacional": 22,
    "solicitante": {
      "usuario_id": 22,
      "nome": "André Luiz Sampaio",
      "email": "pessoa22@example.invalid",
      "whatsapp": "(21) 98914-6786"
    },
    "organizacao": {
      "organizacao_id": 2,
      "nome": "Grupo Mãos da Baía",
      "setor_economico": "cultura",
      "email_contato": "contato02@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "comercialização",
    "descricao": "Definição de estratégia de venda para a nova linha de produtos de cerâmica.",
    "urgencia": "MEDIUM",
    "situacao": "Concluída",
    "nota_conclusao": "Atendimento concluído: ações realizadas e resultados registrados com o grupo.",
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Em atendimento",
        "situacao_nova": "Concluída",
        "justificativa": "Ações previstas realizadas e resultados registrados.",
        "ocorrido_em": new Date("2026-10-22T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-22T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-22T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000023",
    "demanda_id_relacional": 23,
    "solicitante": {
      "usuario_id": 23,
      "nome": "Débora Antunes Farias",
      "email": "pessoa23@example.invalid",
      "whatsapp": "(21) 98951-7049"
    },
    "organizacao": {
      "organizacao_id": 3,
      "nome": "Associação Maré Viva",
      "setor_economico": "alimentação",
      "email_contato": "contato03@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "apoio administrativo",
    "descricao": "Orientação sobre controle de estoque e registro de vendas do grupo.",
    "urgencia": "HIGH",
    "situacao": "Recusada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Recusada",
        "justificativa": "Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.",
        "ocorrido_em": new Date("2026-10-23T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-23T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-23T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000024",
    "demanda_id_relacional": 24,
    "solicitante": {
      "usuario_id": 24,
      "nome": "Leonardo Machado Reis",
      "email": "pessoa24@example.invalid",
      "whatsapp": "(21) 98988-7312"
    },
    "organizacao": {
      "organizacao_id": 4,
      "nome": "Rede de Costura Solidária",
      "setor_economico": "serviços",
      "email_contato": "contato04@example.invalid"
    },
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "parceria",
    "descricao": "Apoio técnico para submissão de projeto a edital de fomento.",
    "urgencia": "LOW",
    "situacao": "Cancelada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Cancelada",
        "justificativa": "Cancelada a pedido do solicitante antes do início do atendimento.",
        "ocorrido_em": new Date("2026-10-24T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-24T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-24T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000025",
    "demanda_id_relacional": 25,
    "solicitante": {
      "usuario_id": 25,
      "nome": "Simone Tavares Braga",
      "email": "pessoa25@example.invalid",
      "whatsapp": "(21) 99025-7575"
    },
    "organizacao": {
      "organizacao_id": 5,
      "nome": "Cooperativa Sementes de Itaipu",
      "setor_economico": "artesanato",
      "email_contato": "contato05@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "formação",
    "descricao": "Oficina sobre boas práticas de manipulação de alimentos para a cozinha comunitária.",
    "urgencia": "MEDIUM",
    "situacao": "Pendente",
    "nota_conclusao": null,
    "historico": [],
    "criado_em": new Date("2026-10-25T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-25T12:00:00.000Z")
  },
  {
    "codigo": "ITES-00000026",
    "demanda_id_relacional": 26,
    "solicitante": {
      "usuario_id": 1,
      "nome": "Ana Paula Ferreira",
      "email": "pessoa01@example.invalid",
      "whatsapp": "(21) 98137-1263"
    },
    "organizacao": {
      "organizacao_id": 6,
      "nome": "Coletivo Cultura em Rede",
      "setor_economico": "agricultura",
      "email_contato": "contato06@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "comunicação",
    "descricao": "Orientação para manter um calendário de publicações nas redes sociais.",
    "urgencia": "HIGH",
    "situacao": "Aceita para atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Aceita para atendimento",
        "justificativa": "Demanda alinhada às linhas de atuação da ITES; aceita para atendimento.",
        "ocorrido_em": new Date("2026-10-26T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-26T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-26T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000027",
    "demanda_id_relacional": 27,
    "solicitante": {
      "usuario_id": 2,
      "nome": "Marcos Vinícius Souza",
      "email": "pessoa02@example.invalid",
      "whatsapp": "(21) 98174-1526"
    },
    "organizacao": {
      "organizacao_id": 7,
      "nome": "Grupo Sabores de Niterói",
      "setor_economico": "cultura",
      "email_contato": "contato07@example.invalid"
    },
    "condicao": "PARTNER",
    "condicao_outra": null,
    "servico": "comercialização",
    "descricao": "Inserção dos produtos do grupo em compras institucionais e mercados públicos.",
    "urgencia": "LOW",
    "situacao": "Em atendimento",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Aceita para atendimento",
        "situacao_nova": "Em atendimento",
        "justificativa": "Equipe definida e plano de atendimento iniciado com o grupo.",
        "ocorrido_em": new Date("2026-10-27T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-27T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-27T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000028",
    "demanda_id_relacional": 28,
    "solicitante": {
      "usuario_id": 3,
      "nome": "Juliana Rocha Lima",
      "email": "pessoa03@example.invalid",
      "whatsapp": "(21) 98211-1789"
    },
    "organizacao": null,
    "condicao": "OTHER",
    "condicao_outra": "Representante comunitário",
    "servico": "apoio administrativo",
    "descricao": "Apoio para inscrição do empreendimento no cadastro de economia solidária.",
    "urgencia": "MEDIUM",
    "situacao": "Concluída",
    "nota_conclusao": "Atendimento concluído: ações realizadas e resultados registrados com o grupo.",
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Em atendimento",
        "situacao_nova": "Concluída",
        "justificativa": "Ações previstas realizadas e resultados registrados.",
        "ocorrido_em": new Date("2026-10-28T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-28T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-28T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000029",
    "demanda_id_relacional": 29,
    "solicitante": {
      "usuario_id": 4,
      "nome": "Carlos Eduardo Martins",
      "email": "pessoa04@example.invalid",
      "whatsapp": "(21) 98248-2052"
    },
    "organizacao": {
      "organizacao_id": 9,
      "nome": "Rede de Agricultura Urbana",
      "setor_economico": "serviços",
      "email_contato": "contato09@example.invalid"
    },
    "condicao": "GROUP",
    "condicao_outra": null,
    "servico": "parceria",
    "descricao": "Parceria com universidade para pesquisa sobre o impacto do grupo no território.",
    "urgencia": "HIGH",
    "situacao": "Recusada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Recusada",
        "justificativa": "Pedido fora do escopo atual da incubadora; solicitante orientado a procurar a rede parceira.",
        "ocorrido_em": new Date("2026-10-29T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-29T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-29T13:00:00.000Z")
  },
  {
    "codigo": "ITES-00000030",
    "demanda_id_relacional": 30,
    "solicitante": {
      "usuario_id": 5,
      "nome": "Fernanda Alves Costa",
      "email": "pessoa05@example.invalid",
      "whatsapp": "(21) 98285-2315"
    },
    "organizacao": {
      "organizacao_id": 10,
      "nome": "Cooperativa de Reciclagem Horizonte",
      "setor_economico": "artesanato",
      "email_contato": "contato10@example.invalid"
    },
    "condicao": "FORUM",
    "condicao_outra": null,
    "servico": "formação",
    "descricao": "Formação de jovens do grupo em uso de ferramentas digitais de trabalho.",
    "urgencia": "LOW",
    "situacao": "Cancelada",
    "nota_conclusao": null,
    "historico": [
      {
        "responsavel": {
          "usuario_id": 26,
          "nome": "Helena Coutinho Prado"
        },
        "situacao_anterior": "Pendente",
        "situacao_nova": "Cancelada",
        "justificativa": "Cancelada a pedido do solicitante antes do início do atendimento.",
        "ocorrido_em": new Date("2026-10-30T13:00:00.000Z")
      }
    ],
    "criado_em": new Date("2026-10-30T12:00:00.000Z"),
    "atualizado_em": new Date("2026-10-30T13:00:00.000Z")
  }
];
bd.demandas.deleteMany({});
const resultado = bd.demandas.insertMany(documentos);
print('Documentos inseridos em demandas: ' + Object.keys(resultado.insertedIds).length);
print('Total na coleção: ' + bd.demandas.countDocuments());
