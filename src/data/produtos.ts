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
      'Contrate agentes de IA por função, com memória da empresa, canais de WhatsApp e Instagram, aprovações, rotinas e controle de custo. Em ambiente dedicado, operado pela ArbTech.',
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
      'Ambiente dedicado, operado pela ArbTech, com banco separado por empresa: os seus dados não se misturam com os de outros clientes.',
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
    nome: 'CRM Imobiliário',
    tituloSeo: 'CRM e ERP imobiliário com IA: leads, imóveis, contratos, vistorias, financeiro e marketing',
    descricaoSeo:
      'Sistema integrado para imobiliárias e corretoras: atendimento por IA no WhatsApp, funil, carteira de imóveis com vitrine, contratos, vistorias com apoio da IA, financeiro com PIX e repasses, jurídico, consulta de crédito e marketing no Instagram.',
    chamada: 'Um ERP completo para o mercado imobiliário, com IA em cada etapa.',
    resumo:
      'Mais que um CRM: é o sistema inteiro da imobiliária, todo integrado. O lead chega pelo WhatsApp e é atendido pela IA, o imóvel cadastrado vira vitrine e anúncio, a negociação vira contrato, a vistoria sai das fotos tiradas no imóvel, e aluguéis, repasses e comissões fecham no financeiro. Um cadastro alimenta todo o resto.',
    paraQuem: 'Imobiliárias, corretoras e administradoras de aluguel que hoje usam planilhas e vários sistemas soltos para vender, alugar e administrar imóveis.',
    modulos: [
      { titulo: 'Leads, funil e visitas', texto: 'Pessoas, oportunidades por etapa, visitas e agenda integrada, com tarefas e lembretes para cada corretor.' },
      { titulo: 'Atendente de IA no WhatsApp', texto: 'Responde, qualifica, sugere imóveis e marca visitas, e passa a conversa ao corretor com o resumo pronto.' },
      { titulo: 'Imóveis, vitrine e mapa', texto: 'Carteira completa com fotos, situação comercial e administração, vitrine pública com página por imóvel e visão em mapa.' },
      { titulo: 'Contratos e documentos', texto: 'Venda, locação e administração com checklist, documentos guardados no Drive e parcelas de aluguel geradas automaticamente.' },
      { titulo: 'Vistorias com IA', texto: 'As fotos são tiradas pelo celular, a IA descreve cada avaria e quem vistoria confere. No fim, saem o laudo e o termo de chaves.' },
      { titulo: 'Financeiro integrado', texto: 'Recebimentos com PIX e baixa automática, repasses aos proprietários, comissões de corretagem e recibos pelo WhatsApp.' },
      { titulo: 'Jurídico', texto: 'Minutas, pareceres e prazos preparados por um agente jurídico, como orientação preventiva para revisão do advogado.' },
      { titulo: 'Consulta de crédito', texto: 'Consulta SPC do interessado dentro do fluxo da locação, antes de seguir para o contrato.' },
      { titulo: 'Marketing imobiliário', texto: 'Posts, carrosséis e reels dos imóveis para Instagram e Facebook, gerados das fotos e vídeos e publicados só com a sua aprovação.' },
    ],
    fluxo: [
      { titulo: 'Captação', texto: 'O imóvel entra na carteira com fotos e vai para a vitrine e para os anúncios nas redes.' },
      { titulo: 'Atendimento', texto: 'O lead chega pelo anúncio ou pelo WhatsApp, a IA qualifica e agenda a visita com o corretor.' },
      { titulo: 'Negociação', texto: 'Consulta de crédito, proposta e contrato com os documentos no mesmo lugar.' },
      { titulo: 'Administração', texto: 'Vistoria com apoio da IA, cobrança mensal com PIX, repasse ao proprietário e comissão do corretor.' },
    ],
    diferenciais: [
      'Tudo integrado: o mesmo cadastro alimenta vitrine, anúncios, contrato, vistoria e financeiro.',
      'IA em cada etapa, do atendimento no WhatsApp à vistoria e ao jurídico, com aprovação humana no que importa.',
      'Financeiro com PIX e baixa automática, repasses e comissões, sem planilha paralela.',
      'Em produção numa corretora, rodando em Kubernetes com backup diário.',
    ],
    stack: ['Fastify', 'React', 'PostgreSQL', 'Redis + BullMQ', 'FFmpeg', 'WhatsApp Cloud API', 'Instagram Graph API', 'Asaas (PIX)', 'Google Drive', 'Kubernetes (OKE)'],
    status: 'Em produção',
    faq: [
      { pergunta: 'Por que chamar de ERP e não só de CRM?', resposta: 'Porque ele não para na venda. Além de leads e funil, cuida de contratos, vistorias, cobrança, repasses, comissões, jurídico e marketing: a operação inteira da imobiliária num sistema só.' },
      { pergunta: 'Substitui o sistema que usamos hoje?', resposta: 'Na maioria dos casos, sim. Quando faz sentido manter algum sistema, integramos em vez de duplicar.' },
      { pergunta: 'Dá para importar nossos dados?', resposta: 'Sim. Importamos contatos, imóveis, contratos e histórico de planilhas ou do sistema atual.' },
      { pergunta: 'A IA faz alguma coisa sem eu saber?', resposta: 'Não. Mensagens novas, publicações e ações sensíveis passam pela sua aprovação. A IA prepara; você decide.' },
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
      { titulo: 'Painel e wallboard', texto: 'Fila por prioridade para quem atende e um wallboard ao vivo para a TV da operação: agentes, estados, log do deploy e aprovações pendentes.' },
      { titulo: 'Agente de infraestrutura', texto: 'Coleta eventos de alerta do Kubernetes, investiga com ferramentas somente leitura e grava um relatório de causa raiz por problema.' },
      { titulo: 'Correção com aprovação', texto: 'Gerar plano e aprovar e executar: o agente só aplica a correção depois do seu clique, e só onde é permitido.' },
      { titulo: 'Time de agentes', texto: 'Oito agentes especialistas (arquitetura, nuvem, segurança, DevOps, observabilidade, FinOps, backend) coordenados por um tech lead de IA. Você conversa com cada um no console, com teto de gasto e auditoria de quem perguntou o quê.' },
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
