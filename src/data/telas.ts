// Gravações reais dos produtos (public/telas). Para atualizar: gravar os quadros no sistema,
// montar o vídeo e trocar os arquivos mantendo os nomes.
export const TELAS = {
  central: {
    endereco: 'agentes.arbtech.com.br',
    capa: '/telas/central-visao-geral-v2.webp',
    capaPequena: '/telas/central-visao-geral-v2-784.webp',
    video: '/telas/central-fluxo-v2.mp4',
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
  aiops: {
    endereco: 'central de chamados · em produção',
    capa: '/telas/aiops-visao-geral.webp',
    capaPequena: '/telas/aiops-visao-geral-784.webp',
    video: '/telas/aiops-operacao.mp4',
    descricao:
      'Gravação da central de chamados em produção num cliente: fila de chamados com mudanças e requisições; wallboard da operação com o time de oito agentes coordenado pelo tech lead de IA, a máquina de estados, o log ao vivo do Argo CD e a aprovação humana no celular; console com cada agente, seu modelo e o chamado em que está; e o chat em que o operador pede ao arquiteto de nuvem a causa provável de um incidente e um plano de correção para aprovar.',
  },
} as const

export type ChaveDaTela = keyof typeof TELAS
