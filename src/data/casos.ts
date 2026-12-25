// Casos reais, sem nome de cliente. Nenhum número aqui é estimado: só o que foi entregue.
export interface Caso {
  slug: string
  titulo: string
  cliente: string
  frente: string
  contexto: string
  feito: string[]
  resultado: string[]
  stack: string[]
}

export const CASOS: Caso[] = [
  {
    slug: 'corretora-vps-para-kubernetes',
    titulo: 'De uma VPS para Kubernetes, com um CRM de IA no meio do caminho',
    cliente: 'Corretora de imóveis',
    frente: 'Cloud, Kubernetes e agentes de IA',
    contexto:
      'O CRM da corretora rodava em uma VPS com Docker Compose: API, worker de vídeo, interface, banco e fila na mesma máquina, com deploy por script e backup sem teste de restauração.',
    feito: [
      'Migração para Kubernetes na Oracle Cloud (OKE), com PostgreSQL e Redis no cluster em volume persistente.',
      'Deploy por GitOps com Argo CD e imagens em registry privado.',
      'Certificados automáticos, domínio próprio e vitrine pública de imóveis.',
      'Backup diário do banco para armazenamento de objetos, com rotina de restauração documentada.',
      'Atendente de IA no WhatsApp e geração automática de vídeos dos imóveis para o Instagram.',
    ],
    resultado: [
      'Deploy virou commit revisado, com volta de versão pelo Argo CD.',
      'A VPS deixou de ser ponto único de falha.',
      'O atendimento de primeiro contato no WhatsApp passou a acontecer fora do horário comercial.',
    ],
    stack: ['OKE', 'Argo CD', 'PostgreSQL', 'Redis', 'BullMQ', 'FFmpeg', 'WhatsApp Cloud API'],
  },
  {
    slug: 'plataforma-de-viagens-atendimento',
    titulo: 'Central de chamados com IA e GitOps numa plataforma de viagens',
    cliente: 'Plataforma de viagens corporativas',
    frente: 'Google Cloud, GitOps, DevSecOps e AIOps',
    contexto:
      'Os chamados técnicos chegavam soltos no chat do time, sem fila, prioridade nem histórico. A operação precisava de visibilidade sem abrir mão de segurança: login corporativo, banco sem IP público e deploy rastreável.',
    feito: [
      'Bot no canal de atendimento que classifica categoria e prioridade e abre o chamado.',
      'API de chamados com máquina de estados, movida do GKE para o Cloud Run, com banco no Cloud SQL sem IP público.',
      'Painel e wallboard atrás de login Google, com GitOps no Argo CD e builds no Cloud Build.',
      'Console com agente de nuvem, teto de gasto mensal e auditoria por usuário.',
    ],
    resultado: [
      'Todo chamado passou a ter dono, estado e histórico.',
      'A API saiu do cluster para o Cloud Run, com escala automática e sem servidor para manter.',
      'Deploy de cada componente rastreável do commit até a produção.',
    ],
    stack: ['Cloud Run', 'GKE', 'Cloud SQL', 'Cloud Build', 'Argo CD', 'NestJS', 'oauth2-proxy'],
  },
  {
    slug: 'aiops-no-kubernetes',
    titulo: 'Agente de AIOps que investiga o cluster e pede licença para corrigir',
    cliente: 'Projeto próprio da ArbTech',
    frente: 'Observabilidade e AIOps',
    contexto:
      'Eventos de alerta no Kubernetes passavam despercebidos até virar incidente, e a investigação dependia de alguém experiente lendo eventos, logs e estado dos recursos.',
    feito: [
      'Coletor que lê os eventos de alerta do cluster a cada três minutos.',
      'Agente de análise com ferramentas MCP somente leitura, que grava um relatório de causa raiz por problema.',
      'Agente de correção separado, acionado por “Gerar plano” e “Aprovar e executar”, com lista de ações permitidas por namespace.',
      'Interface com indicadores, relatórios com busca e interruptor para desligar a IA.',
    ],
    resultado: [
      'Cada alerta chega com uma hipótese de causa escrita.',
      'Nenhuma escrita no cluster acontece sem aprovação humana.',
    ],
    stack: ['FastAPI', 'LangChain', 'MCP Kubernetes', 'PostgreSQL', 'OKE'],
  },
  {
    slug: 'central-de-agentes-no-oke',
    titulo: 'Central de Agentes na nossa infraestrutura, com os dados sob nosso controle',
    cliente: 'Uso interno da ArbTech',
    frente: 'Kubernetes, CI/CD e agentes de IA',
    contexto:
      'A plataforma de agentes de IA que adotamos dependia de um backend como serviço para banco, autenticação, arquivos e tempo real. Queríamos os dados e o custo sob nosso controle, no mesmo cluster das outras aplicações.',
    feito: [
      'Troca do backend por PostgreSQL puro e armazenamento de objetos da Oracle Cloud.',
      'Autenticação própria com sessão assinada, tempo real com LISTEN/NOTIFY e cofre de segredos criptografado.',
      'Build automático, imagem privada e deploy por Argo CD, com backup diário do banco.',
    ],
    resultado: [
      'Conversas, memória e arquivos dos agentes ficam no nosso banco e no nosso bucket.',
      'A Central roda em produção e é a base do serviço que oferecemos aos clientes, em ambiente dedicado.',
    ],
    stack: ['OKE', 'PostgreSQL + pgvector', 'OCI Object Storage', 'Argo CD', 'GitHub Actions', 'Next.js'],
  },
]

export function caso(slug: string): Caso | undefined {
  return CASOS.find((c) => c.slug === slug)
}
