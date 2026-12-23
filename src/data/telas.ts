// Vídeos dos produtos (public/telas): demonstrações animadas, com dados ilustrativos; não mostram clientes nem imóveis reais.
// central e crm: projetos HyperFrames renderizados e montados por scripts/montar-demo.sh. aiops: scripts/montar-aiops.sh.
// Ao trocar um vídeo, use um nome de arquivo novo: o Cloudflare guarda o antigo.
export const TELAS = {
  central: {
    endereco: 'agentes.arbtech.com.br · demonstração',
    capa: '/telas/central-painel.webp',
    capaPequena: '/telas/central-painel-800.webp',
    video: '/telas/central-painel.mp4',
    tamanho: [1600, 900],
    descricao:
      'Demonstração da Central de Agentes, com dados ilustrativos: o dono pede em português o post de lançamento do site; o agente Barros divide o trabalho entre a equipe; texto, arte e checagem dos fatos ficam prontos ao mesmo tempo; o post chega para aprovação, sem nada publicado; o dono aprova e os indicadores são atualizados.',
  },
  crm: {
    endereco: 'crm.arbtech.com.br · demonstração',
    capa: '/telas/crm-painel.webp',
    capaPequena: '/telas/crm-painel-800.webp',
    video: '/telas/crm-painel.mp4',
    tamanho: [1600, 900],
    descricao:
      'Demonstração do CRM imobiliário, com dados ilustrativos: uma interessada escreve no WhatsApp e a IA responde e qualifica; o sistema encontra o imóvel compatível na carteira e marca a visita; o contrato chega com documentos, crédito, vistoria e minuta prontos para o gestor aprovar; e o negócio percorre o funil até a entrega das chaves, com os indicadores atualizados.',
  },
  aiops: {
    endereco: 'central de chamados · demonstração',
    capa: '/telas/aiops-painel.webp',
    capaPequena: '/telas/aiops-painel-800.webp',
    video: '/telas/aiops-painel.mp4',
    tamanho: [1600, 900],
    descricao:
      'Demonstração da central de chamados, com dados ilustrativos: os chamados entram pelo Discord já classificados; o tech lead de IA distribui o trabalho entre cinco especialistas; o agente de segurança revisa a mudança e pede aprovação humana; o responsável aprova pelo celular; e o chamado passa por execução e validação até ser resolvido, com os indicadores atualizados.',
  },
} as const

export type ChaveDaTela = keyof typeof TELAS
