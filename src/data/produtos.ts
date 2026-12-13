export interface Produto {
  slug: string
  nome: string
  tituloSeo: string
  descricaoSeo: string
  chamada: string
  resumo: string
  paraQuem: string
  modulos: { titulo: string; texto: string }[]
  fluxo: { titulo: string; texto: string }[]
  diferenciais: string[]
  stack: string[]
  status: string
  faq: { pergunta: string; resposta: string }[]
  servico: string
  caso?: string
}

export const PRODUTOS: Produto[] = [
  {
    slug: 'central-de-agentes',
    nome: 'Central de Agentes',
    tituloSeo: 'Central de Agentes: equipe de agentes de IA para a sua empresa',
    descricaoSeo:
      'Contrate agentes de IA por função, com memória da empresa, canais de WhatsApp e Instagram, aprovações, rotinas e controle de custo. Roda na sua nuvem.',
    chamada: 'Uma equipe de IA com cargos, memória e um chefe: você.',
    resumo:
      'A Central de Agentes reúne agentes de IA por função, como atendimento, vendas, conteúdo, cobrança e projetos, que trabalham nos seus canais, consultam a memória da empresa e pedem sua aprovação antes de qualquer ação fora da rotina.',
    paraQuem: 'Empresas que querem tirar tarefas repetidas do time sem perder o controle do que é dito e feito em nome delas.',
    modulos: [
      { titulo: 'Equipe por departamentos', texto: 'Contrate agentes prontos por cargo, organize em grupos e defina o que cada um pode fazer sozinho.' },
      { titulo: 'Cérebro da empresa', texto: 'Produtos, preços, políticas e decisões em notas que os agentes consultam e atualizam, com histórico de cada mudança.' },
      { titulo: 'Caixa de entrada única', texto: 'WhatsApp, Instagram e outros canais no mesmo lugar, com o agente respondendo e você assumindo quando quiser.' },
      { titulo: 'Aprovações', texto: 'Mensagens novas, gastos e ações sensíveis chegam para você aprovar, ajustar ou recusar, inclusive pelo celular.' },
      { titulo: 'Rotinas e tarefas', texto: 'Agentes executam rotinas agendadas e acompanham tarefas, com relatório do que foi feito.' },
      { titulo: 'Custo sob controle', texto: 'Teto de gasto por mês, custo por agente e por conversa, e escolha do modelo de IA por tarefa.' },
    ],
    fluxo: [
      { titulo: 'Um cliente escreve no WhatsApp', texto: 'A mensagem cai na caixa de entrada e o agente de atendimento é acionado.' },
      { titulo: 'O agente consulta o Cérebro', texto: 'Ele busca preço, política e histórico do cliente antes de escrever.' },
      { titulo: 'Rotina ou aprovação', texto: 'Se a resposta é rotina, sai na hora. Se envolve proposta, desconto ou algo novo, vai para sua aprovação.' },
      { titulo: 'Você decide em um toque', texto: 'Aprova, edita ou recusa. O agente aprende com o ajuste.' },
    ],
    diferenciais: [
      'Roda na sua nuvem, com banco próprio: as conversas e a memória ficam com você.',
      'Aprovação humana por padrão, com autonomia que cresce conforme a confiança.',
      'Vários modelos de IA, trocáveis por agente.',
      'Em produção na própria ArbTech, em Kubernetes na Oracle Cloud.',
    ],
    stack: ['Next.js', 'PostgreSQL + pgvector', 'Object Storage', 'Kubernetes (OKE)', 'Argo CD', 'Claude', 'OpenAI'],
    status: 'Em produção',
    faq: [
      { pergunta: 'Preciso de equipe técnica para usar?', resposta: 'Não. A configuração do dia a dia é pela tela: contratar agentes, ajustar instruções, ligar canais e aprovar. A instalação e a infraestrutura ficam com a ArbTech.' },
      { pergunta: 'Posso personalizar os agentes?', resposta: 'Sim. Instruções, ferramentas, autonomia, canais e memória são ajustáveis por agente, e criamos ferramentas sob medida para os seus sistemas.' },
      { pergunta: 'Quanto custa?', resposta: 'Depende do número de agentes, canais e do volume de uso de IA. O custo da IA é transparente e tem teto mensal. Fale com a gente para uma proposta.' },
    ],
    servico: 'agentes-de-ia',
    caso: 'central-de-agentes-no-oke',
  },
  {
    slug: 'crm-com-ia',
    nome: 'CRM com IA',
    tituloSeo: 'CRM com IA para imobiliárias e corretoras: leads, imóveis, contratos e marketing',
    descricaoSeo:
      'CRM com agente de atendimento no WhatsApp, funil de vendas, cadastro de imóveis, vitrine pública, contratos, vistorias, financeiro e vídeos de imóveis gerados automaticamente.',
    chamada: 'Do primeiro contato no WhatsApp ao contrato assinado, num lugar só.',
    resumo:
      'Um CRM feito para a rotina de uma corretora: o agente de IA atende o lead no WhatsApp, o funil mostra cada oportunidade, os imóveis viram vitrine e vídeo para as redes, e contratos, vistorias e recebimentos ficam no mesmo sistema.',
    paraQuem: 'Imobiliárias e corretoras, e empresas de serviço com funil de vendas, atendimento por WhatsApp e muito material visual.',
    modulos: [
      { titulo: 'Leads e funil', texto: 'Pessoas, oportunidades e funil por etapa, com tarefas, visitas e agenda integrada ao Google.' },
      { titulo: 'Atendente de IA no WhatsApp', texto: 'Responde, qualifica e agenda visitas, e passa a conversa para o corretor com o resumo pronto.' },
      { titulo: 'Imóveis e vitrine', texto: 'Cadastro completo com fotos, vitrine pública com página por imóvel e compartilhamento direto.' },
      { titulo: 'Marketing automático', texto: 'Legendas, artes e vídeos curtos dos imóveis gerados a partir das fotos, prontos para publicar no Instagram.' },
      { titulo: 'Contratos e vistorias', texto: 'Contratos, documentos, vistorias com fotos e consulta de crédito no fluxo da negociação.' },
      { titulo: 'Financeiro', texto: 'Aluguéis, recebimentos e recibos enviados pelo WhatsApp, com relatórios.' },
    ],
    fluxo: [
      { titulo: 'Lead chega', texto: 'Pelo anúncio, pela vitrine ou pelo WhatsApp. O registro é criado na hora.' },
      { titulo: 'Agente qualifica', texto: 'Entende o que a pessoa procura, sugere imóveis e marca a visita.' },
      { titulo: 'Corretor assume', texto: 'Recebe o resumo, faz a visita e avança a oportunidade no funil.' },
      { titulo: 'Fechamento', texto: 'Contrato, vistoria e cobrança mensal seguem no mesmo sistema.' },
    ],
    diferenciais: [
      'Agente de IA nativo, com aprovação para ações sensíveis.',
      'Vídeos de imóveis gerados automaticamente a partir das fotos.',
      'Integração oficial com WhatsApp e Instagram da Meta.',
      'Em produção numa corretora, rodando em Kubernetes com backup diário.',
    ],
    stack: ['Fastify', 'React', 'PostgreSQL', 'Redis + BullMQ', 'FFmpeg', 'WhatsApp Cloud API', 'Instagram Graph API', 'Kubernetes (OKE)'],
    status: 'Em produção',
    faq: [
      { pergunta: 'Serve para outros segmentos?', resposta: 'O núcleo de leads, funil, atendimento por IA, contratos e financeiro serve para empresas de serviço em geral. Os módulos de imóveis e vistorias são específicos do mercado imobiliário.' },
      { pergunta: 'Dá para importar nossos dados?', resposta: 'Sim. Importamos contatos, imóveis e histórico de planilhas ou do sistema atual.' },
    ],
    servico: 'agentes-de-ia',
    caso: 'corretora-vps-para-kubernetes',
  },
  {
    slug: 'aiops-e-atendimento',
    nome: 'AIOps e Central de Chamados',
    tituloSeo: 'AIOps e central de chamados com agente de infraestrutura',
    descricaoSeo:
      'Chamados que nascem no chat do time, classificados por IA, com painel, wallboard e um agente de infraestrutura que investiga incidentes no Kubernetes e propõe correções para aprovação.',
    chamada: 'Chamado aberto, classificado e investigado antes de alguém abrir o terminal.',
    resumo:
      'Uma central de chamados técnicos integrada ao chat do time, com classificação por IA, painel de acompanhamento e wallboard para a operação, e um agente de infraestrutura que lê o cluster, encontra a causa provável e propõe a correção. A execução só acontece com aprovação.',
    paraQuem: 'Times de tecnologia e de operação que atendem clientes ou outras áreas e querem reduzir o tempo entre o alerta e a solução.',
    modulos: [
      { titulo: 'Abertura pelo chat', texto: 'O chamado nasce de uma mensagem no canal do time ou pela API. O bot classifica categoria e prioridade e abre a conversa do chamado.' },
      { titulo: 'Máquina de estados', texto: 'Aberto, em atendimento, aguardando, resolvido: cada transição registrada, com responsável e prazo.' },
      { titulo: 'Painel e wallboard', texto: 'Fila por prioridade para quem atende e um wallboard para a TV da operação, com login corporativo.' },
      { titulo: 'Agente de infraestrutura', texto: 'Coleta eventos de alerta do Kubernetes, investiga com ferramentas somente leitura e grava um relatório de causa raiz por problema.' },
      { titulo: 'Correção com aprovação', texto: 'Gerar plano e aprovar e executar: o agente só aplica a correção depois do seu clique, e só onde é permitido.' },
      { titulo: 'Console de agentes', texto: 'Converse com o agente de nuvem sobre o ambiente, com teto de gasto mensal e auditoria de quem perguntou o quê.' },
    ],
    fluxo: [
      { titulo: 'Alerta ou mensagem', texto: 'Um evento de alerta no cluster ou uma mensagem no canal de atendimento.' },
      { titulo: 'Classificação', texto: 'A IA define categoria e prioridade e o chamado entra na fila.' },
      { titulo: 'Investigação', texto: 'O agente reúne eventos, logs e estado dos recursos e escreve a causa provável.' },
      { titulo: 'Plano e aprovação', texto: 'Você revisa o plano de correção e aprova. O agente executa e registra.' },
    ],
    diferenciais: [
      'Agente começa somente leitura e só escreve com aprovação e lista de ações permitidas.',
      'Login corporativo, sem banco exposto e com auditoria de cada ação.',
      'Teto de gasto de IA com alerta antes de estourar.',
      'Em produção numa plataforma de viagens corporativas, em Google Cloud.',
    ],
    stack: ['NestJS', 'FastAPI', 'PostgreSQL (Cloud SQL)', 'Cloud Run', 'GKE', 'OKE', 'MCP Kubernetes', 'LangChain', 'Discord'],
    status: 'Em produção',
    faq: [
      { pergunta: 'Funciona com Slack ou Teams?', resposta: 'A versão em produção usa Discord. Slack e Teams seguem o mesmo desenho e podem ser conectados no projeto.' },
      { pergunta: 'Precisa ser Kubernetes?', resposta: 'O agente de infraestrutura foi feito para Kubernetes. A central de chamados funciona com qualquer ambiente.' },
    ],
    servico: 'observabilidade-e-aiops',
    caso: 'plataforma-de-viagens-atendimento',
  },
]

export function produto(slug: string): Produto | undefined {
  return PRODUTOS.find((p) => p.slug === slug)
}
