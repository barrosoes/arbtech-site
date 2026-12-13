// Dados da empresa usados em todo o site. Contatos vazios não aparecem nas páginas.
export const SITE = {
  nome: 'ArbTech',
  url: 'https://arbtech.com.br',
  descricao:
    'Cloud, DevOps e Inteligência Artificial para empresas que precisam operar com segurança: OCI, AWS, GCP e Azure, Kubernetes, GitOps, observabilidade e agentes de IA com aprovação humana.',
  // Preencher antes de publicar. Formato do WhatsApp: só dígitos, com DDI e DDD (ex.: 5527999999999).
  whatsapp: '',
  email: '',
  linkedin: '',
  instagram: '',
  github: 'https://github.com/barrosoes',
  cidade: 'Espírito Santo, Brasil',
} as const

export const MENSAGEM_PADRAO_WHATSAPP = 'Olá! Vim pelo site da ArbTech e quero conversar sobre um projeto.'

export function linkDoWhatsapp(texto: string = MENSAGEM_PADRAO_WHATSAPP): string | null {
  if (!SITE.whatsapp) return null
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`
}

export const MENU = [
  { href: '/servicos/', rotulo: 'Serviços' },
  { href: '/produtos/', rotulo: 'Produtos' },
  { href: '/casos/', rotulo: 'Casos' },
  { href: '/diagnostico/', rotulo: 'Diagnóstico' },
  { href: '/blog/', rotulo: 'Conteúdo' },
  { href: '/sobre/', rotulo: 'Sobre' },
] as const
