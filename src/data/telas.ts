// Vídeos dos produtos (public/telas): gravações reais, exceto quando indicado. Para atualizar: gravar os quadros no sistema,
// montar o vídeo e trocar os arquivos mantendo os nomes.
export const TELAS = {
  central: {
    endereco: 'agentes.arbtech.com.br',
    capa: '/telas/central-visao-geral-v2.webp',
    capaPequena: '/telas/central-visao-geral-v2-784.webp',
    video: '/telas/central-fluxo-v2.mp4',
    tamanho: [1568, 704],
    descricao:
      'Gravação da Central de Agentes da ArbTech: na Visão geral, o dono pede ao agente Barros o post de lançamento do site para o LinkedIn. Barros trabalha, entrega o texto como "Post para aprovação" e avisa que nada foi publicado: a publicação espera o OK do dono.',
  },
  crm: {
    endereco: 'crm.arbtech.com.br',
    capa: '/telas/crm-visao-geral.webp',
    capaPequena: '/telas/crm-visao-geral-784.webp',
    video: '/telas/crm-erp.mp4',
    tamanho: [1568, 704],
    descricao:
      'Gravação do CRM imobiliário, com dados de teste: visão geral com leads, oportunidades, aluguéis e contratos; carteira de imóveis com fotos e vitrine; contratos de locação e administração; vistorias montadas pela IA a partir do vídeo; financeiro com recebimentos, repasses e comissões; jurídico com minutas e pareceres; e marketing com posts, carrosséis e reels para Instagram e Facebook.',
  },
  // Demonstração com dados ilustrativos (scripts/montar-aiops.sh): não mostra o ambiente do cliente.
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
