// Gravações reais dos produtos (public/telas). Para atualizar: gravar os quadros no sistema,
// montar o vídeo e trocar os arquivos mantendo os nomes.
export const TELAS = {
  central: {
    endereco: 'agentes.arbtech.com.br',
    capa: '/telas/central-visao-geral.webp',
    capaPequena: '/telas/central-visao-geral-784.webp',
    video: '/telas/central-fluxo.mp4',
    descricao:
      'Gravação da Central de Agentes da ArbTech: na Visão geral, o dono pede ao agente Barros o post de lançamento do site para o LinkedIn. Barros trabalha, entrega o texto como "Post para aprovação" e avisa que nada foi publicado: a publicação espera o OK do dono.',
  },
  crm: {
    endereco: 'crm.arbtech.com.br',
    capa: '/telas/crm-visao-geral.webp',
    capaPequena: '/telas/crm-visao-geral-784.webp',
    video: '/telas/crm-erp.mp4',
    descricao:
      'Gravação do CRM imobiliário, com dados de teste: visão geral com leads, oportunidades, aluguéis e contratos; carteira de imóveis com fotos e vitrine; contratos de locação e administração; vistorias montadas pela IA a partir do vídeo; financeiro com recebimentos, repasses e comissões; jurídico com minutas e pareceres; e marketing com posts, carrosséis e reels para Instagram e Facebook.',
  },
} as const

export type ChaveDaTela = keyof typeof TELAS
