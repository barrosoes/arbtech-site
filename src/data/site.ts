// Dados da empresa usados em todo o site. Contatos vazios não aparecem nas páginas.
export const SITE = {
  nome: 'ArbTech',
  url: 'https://arbtech.com.br',
  descricao:
    'Cloud, DevOps e Inteligência Artificial para empresas que precisam operar com segurança: OCI, AWS, GCP e Azure, Kubernetes, GitOps, observabilidade e agentes de IA com aprovação humana.',
  // WhatsApp: só dígitos, com DDI e DDD. Instagram vazio até a conta da ArbTech existir (vazio não aparece).
  whatsapp: '5527997174483',
  email: 'barrosoes@gmail.com',
  // Página da empresa no LinkedIn (canal principal) e o perfil do fundador.
  linkedin: 'https://www.linkedin.com/company/arbtech-br/',
  linkedinFundador: 'https://www.linkedin.com/in/anderson-rodrigues-barroso/',
  instagram: '',
  github: 'https://github.com/barrosoes',
  cidade: 'Vila Velha, Espírito Santo, Brasil',
  fundacao: '2022',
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
