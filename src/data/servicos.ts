export interface Servico {
  slug: string
  nome: string
  tituloSeo: string
  descricaoSeo: string
  chamada: string
  resumo: string
  sinais: string[]
  entregaveis: { titulo: string; texto: string }[]
  processo: { titulo: string; texto: string }[]
  tecnologias: string[]
  faq: { pergunta: string; resposta: string }[]
  casos: string[]
  produto?: string
}

export const SERVICOS: Servico[] = [
  {
    slug: 'cloud-e-migracao',
    nome: 'Cloud e migração',
    tituloSeo: 'Consultoria em Cloud, migração e FinOps (OCI, AWS, GCP, Azure)',
    descricaoSeo:
      'Arquitetura, migração de VPS e data center para a nuvem, redução de custos e governança em Oracle Cloud, AWS, Google Cloud e Azure.',
    chamada: 'Sair da VPS ou do data center sem parar a operação, e pagar só pelo que usa.',
    resumo:
      'Desenhamos a arquitetura, migramos aplicações e bancos com plano de volta pronto e deixamos a conta da nuvem legível: cada recurso com dono, ambiente e centro de custo.',
    sinais: [
      'A aplicação roda numa VPS ou num servidor que ninguém quer reiniciar.',
      'A fatura da nuvem cresce todo mês e ninguém sabe dizer por quê.',
      'Produção, homologação e desenvolvimento foram criados à mão e já não são iguais.',
      'Backup existe, mas ninguém testou uma restauração.',
    ],
    entregaveis: [
      { titulo: 'Arquitetura de referência', texto: 'Redes, contas ou compartimentos, acesso e alta disponibilidade desenhados para o seu tamanho, com diagrama e decisões registradas.' },
      { titulo: 'Migração com volta garantida', texto: 'Aplicações e bancos movidos em etapas, com ensaio, janela combinada e roteiro de rollback testado antes do dia.' },
      { titulo: 'FinOps na prática', texto: 'Etiquetas por centro de custo, direito de tamanho das máquinas, reservas e desligamento do que não é usado, com relatório mensal.' },
      { titulo: 'Backups que restauram', texto: 'Rotina de backup do banco e dos arquivos para armazenamento de objetos, com teste de restauração agendado.' },
      { titulo: 'Rede e acesso', texto: 'VPN, bastion ou acesso por identidade, sem porta de banco aberta para a internet e com chaves rotacionadas.' },
      { titulo: 'Documentação viva', texto: 'Inventário dos ambientes, runbooks e o porquê de cada escolha, num repositório que acompanha a infraestrutura.' },
    ],
    processo: [
      { titulo: 'Levantamento', texto: 'Inventário do que existe hoje, dependências entre sistemas, custos e riscos.' },
      { titulo: 'Desenho', texto: 'Arquitetura alvo, plano de ondas de migração e estimativa de custo mensal.' },
      { titulo: 'Migração em ondas', texto: 'Cada onda com ensaio, janela e plano de volta. Nada vai para produção sem você aprovar.' },
      { titulo: 'Estabilização', texto: 'Acompanhamento pós-migração, ajuste de custo e entrega da documentação ao seu time.' },
    ],
    tecnologias: ['Oracle Cloud (OCI)', 'AWS', 'Google Cloud', 'Azure', 'Object Storage / S3', 'Cloudflare', 'Terraform', 'PostgreSQL'],
    faq: [
      { pergunta: 'Vocês trabalham com mais de uma nuvem?', resposta: 'Sim. Temos projetos em OCI, AWS, Google Cloud e Azure. A escolha depende de custo, dos serviços que você já usa e de onde estão seus clientes, não de preferência nossa.' },
      { pergunta: 'A migração derruba o sistema?', resposta: 'O objetivo é não derrubar. Migramos em ondas, com ensaio antes e janela combinada para a virada. Quando existe risco de parada, você sabe antes quanto tempo e qual o plano de volta.' },
      { pergunta: 'Dá para reduzir a conta sem trocar de nuvem?', resposta: 'Na maioria dos casos, sim. Máquinas superdimensionadas, discos esquecidos e ambientes de teste ligados à noite costumam ser a maior parte do desperdício.' },
      { pergunta: 'Quem fica com o acesso no final?', resposta: 'Você. As contas, as chaves e o código da infraestrutura ficam no seu nome. Saímos sem deixar dependência.' },
    ],
    casos: ['corretora-vps-para-kubernetes', 'plataforma-de-viagens-atendimento'],
  },
  {
    slug: 'kubernetes-e-gitops',
    nome: 'Kubernetes e GitOps',
    tituloSeo: 'Consultoria Kubernetes e GitOps (OKE, GKE, EKS, AKS e Argo CD)',
    descricaoSeo:
      'Clusters Kubernetes gerenciados, deploy declarativo com Argo CD, Helm e Kustomize, autoscaling, rollouts seguros e segredos fora do repositório.',
    chamada: 'O que está no Git é o que está em produção. Sem deploy feito à mão.',
    resumo:
      'Montamos e operamos clusters gerenciados com GitOps: cada mudança é um commit revisado, o Argo CD aplica e qualquer versão anterior volta com um clique.',
    sinais: [
      'O deploy depende de uma pessoa específica rodando comandos.',
      'Ninguém sabe ao certo qual versão está em produção.',
      'Segredos estão em arquivos .env espalhados ou no próprio repositório.',
      'Um pico de acesso derruba a aplicação porque nada escala sozinho.',
    ],
    entregaveis: [
      { titulo: 'Cluster gerenciado pronto para produção', texto: 'OKE, GKE, EKS ou AKS com node pools, ingress, certificados automáticos e limites de recursos por aplicação.' },
      { titulo: 'GitOps com Argo CD', texto: 'Aplicações descritas em Kustomize ou Helm, sincronizadas a partir do Git, com histórico e volta de versão.' },
      { titulo: 'Bancos e estado no cluster', texto: 'PostgreSQL e Redis em StatefulSet com volume persistente e backup, quando faz sentido não pagar um banco gerenciado.' },
      { titulo: 'Segredos e acesso', texto: 'Sealed Secrets ou External Secrets, RBAC por namespace e contas de serviço com o mínimo de permissão.' },
      { titulo: 'Escala e disponibilidade', texto: 'HPA, PodDisruptionBudget, probes bem calibradas e estratégia de rollout por aplicação.' },
      { titulo: 'Imagens enxutas', texto: 'Dockerfiles multi-stage, usuário não-root e build reprodutível, com imagem publicada em registry privado.' },
    ],
    processo: [
      { titulo: 'Containerização', texto: 'Cada aplicação ganha Dockerfile, validação local e imagem publicada.' },
      { titulo: 'Manifests', texto: 'Namespace, deployment, service, ingress com TLS, probes e limites, revisados com você.' },
      { titulo: 'GitOps', texto: 'Argo CD apontando para o repositório. A partir daqui, deploy é pull request.' },
      { titulo: 'Operação', texto: 'Métricas, alertas e runbooks para o dia a dia, e um ensaio de volta de versão.' },
    ],
    tecnologias: ['Kubernetes', 'OKE', 'GKE', 'EKS', 'AKS', 'Argo CD', 'Helm', 'Kustomize', 'cert-manager', 'ingress-nginx', 'Sealed Secrets', 'External Secrets'],
    faq: [
      { pergunta: 'Kubernetes não é demais para uma empresa pequena?', resposta: 'Às vezes é. Se você tem uma aplicação só e pouco tráfego, um serviço gerenciado mais simples pode ser melhor, e dizemos isso no diagnóstico. Quando já existem várias aplicações, workers e bancos, o cluster costuma sair mais barato e mais previsível.' },
      { pergunta: 'Vocês operam o cluster depois?', resposta: 'Podemos operar por contrato mensal ou treinar seu time para operar. Em ambos os casos tudo fica documentado e no seu repositório.' },
      { pergunta: 'E se o Argo CD aplicar algo errado?', resposta: 'A volta é reverter o commit ou escolher a versão anterior. Para mudanças sensíveis, deixamos a sincronização manual, com aprovação.' },
    ],
    casos: ['corretora-vps-para-kubernetes', 'central-de-agentes-no-oke'],
  },
  {
    slug: 'ci-cd-e-infraestrutura-como-codigo',
    nome: 'CI/CD e Infraestrutura como Código',
    tituloSeo: 'CI/CD e Infraestrutura como Código (GitHub Actions, Cloud Build, Terraform)',
    descricaoSeo:
      'Pipelines de build, teste e deploy com GitHub Actions e Cloud Build, e infraestrutura versionada com Terraform e Ansible, com plan revisado antes de cada apply.',
    chamada: 'Do commit à produção em minutos, com o mesmo caminho todas as vezes.',
    resumo:
      'Automatizamos build, teste e publicação, e descrevemos a infraestrutura em código. Ambientes iguais, mudanças revisadas e nenhum clique no console que ninguém lembra de ter dado.',
    sinais: [
      'Publicar uma versão leva uma tarde e um checklist no papel.',
      'Testes existem, mas não rodam antes do deploy.',
      'Recriar um ambiente do zero levaria dias.',
      'Mudanças no console da nuvem não ficam registradas em lugar nenhum.',
    ],
    entregaveis: [
      { titulo: 'Pipeline de entrega', texto: 'Build, testes, análise e publicação da imagem a cada push, com aprovação para produção quando necessário.' },
      { titulo: 'Terraform modular', texto: 'Rede, cluster, banco e armazenamento em módulos reutilizáveis, com estado remoto e travado.' },
      { titulo: 'Plan antes de apply', texto: 'Toda mudança de infraestrutura mostra o que vai mudar e só é aplicada depois de revisada.' },
      { titulo: 'Paridade de ambientes', texto: 'Desenvolvimento, homologação e produção a partir do mesmo código, mudando só variáveis.' },
      { titulo: 'Detecção de drift', texto: 'Rotina que aponta quando alguém mudou a infraestrutura fora do código.' },
      { titulo: 'Configuração com Ansible', texto: 'Servidores e VMs configurados de forma repetível, quando ainda existem fora do cluster.' },
    ],
    processo: [
      { titulo: 'Mapa do caminho atual', texto: 'Como uma mudança chega hoje à produção, e onde ela trava ou quebra.' },
      { titulo: 'Pipeline mínimo', texto: 'Build e testes automáticos primeiro. O ganho aparece na primeira semana.' },
      { titulo: 'Infra em código', texto: 'Importação do que existe para o Terraform, sem recriar o que está funcionando.' },
      { titulo: 'Entrega contínua', texto: 'Deploy automático para homologação e aprovado para produção.' },
    ],
    tecnologias: ['GitHub Actions', 'Google Cloud Build', 'GitLab CI', 'Terraform', 'Ansible', 'Docker', 'Docker Hub', 'OCIR', 'Artifact Registry'],
    faq: [
      { pergunta: 'Precisamos trocar de ferramenta de CI?', resposta: 'Não necessariamente. Trabalhamos com GitHub Actions, Cloud Build e GitLab CI. Só sugerimos trocar quando a ferramenta atual impede o que você precisa.' },
      { pergunta: 'O Terraform vai recriar nossa infraestrutura?', resposta: 'Não. Importamos os recursos existentes para o código e conferimos que o plan não propõe mudanças antes de seguir.' },
      { pergunta: 'Quem aprova o deploy em produção?', resposta: 'Quem você definir. O pipeline pode exigir aprovação de uma pessoa ou de um grupo antes de publicar.' },
    ],
    casos: ['plataforma-de-viagens-atendimento', 'central-de-agentes-no-oke'],
  },
  {
    slug: 'observabilidade-e-aiops',
    nome: 'Observabilidade e AIOps',
    tituloSeo: 'Observabilidade e AIOps (Prometheus, Grafana, Loki, Tempo e agentes de IA)',
    descricaoSeo:
      'Métricas, logs e traces em um só lugar, alertas que importam e agentes de IA que investigam incidentes no Kubernetes e propõem a correção para você aprovar.',
    chamada: 'Saber do problema antes do cliente, e já com a causa provável na mão.',
    resumo:
      'Instrumentamos métricas, logs e traces, definimos alertas por objetivo de serviço e colocamos um agente de IA para investigar cada alerta e sugerir a correção. Ele só executa depois da sua aprovação.',
    sinais: [
      'Vocês descobrem que o sistema caiu porque um cliente reclamou.',
      'Os alertas tocam tanto que ninguém olha mais.',
      'Investigar um erro exige entrar em cinco painéis e no servidor.',
      'O mesmo incidente volta toda semana e é resolvido do mesmo jeito.',
    ],
    entregaveis: [
      { titulo: 'Métricas, logs e traces', texto: 'Prometheus, Loki e Tempo integrados ao Grafana, com painéis por aplicação e por cliente.' },
      { titulo: 'Alertas com objetivo', texto: 'Alertas baseados em SLO e sintomas, roteados para quem resolve, no canal que o time usa.' },
      { titulo: 'Agente de investigação', texto: 'Lê os eventos do cluster, cruza com logs e métricas e escreve um relatório de causa raiz por problema.' },
      { titulo: 'Correção com aprovação', texto: 'O agente propõe o plano e o comando. Nada é aplicado sem o botão de aprovar, e só nos namespaces permitidos.' },
      { titulo: 'Visibilidade de custo', texto: 'Custo por aplicação e por ambiente ao lado das métricas de uso.' },
      { titulo: 'Runbooks vivos', texto: 'Cada incidente resolvido vira um passo a passo que o time e o agente usam na próxima vez.' },
    ],
    processo: [
      { titulo: 'Coleta', texto: 'Instrumentação das aplicações e do cluster, sem mudar código quando não precisa.' },
      { titulo: 'Painéis e alertas', texto: 'O que importa para o negócio primeiro: disponibilidade, latência e erros.' },
      { titulo: 'Agente em leitura', texto: 'O agente começa só investigando e relatando, com acesso somente leitura.' },
      { titulo: 'Correção assistida', texto: 'Com confiança construída, liberamos a execução com aprovação humana e lista de ações permitidas.' },
    ],
    tecnologias: ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'Promtail', 'Alertmanager', 'MCP', 'LangChain', 'OpenAI', 'Claude'],
    faq: [
      { pergunta: 'O agente pode mudar algo em produção sozinho?', resposta: 'Não. Ele começa com acesso somente leitura. A execução só existe depois da aprovação de uma pessoa, e apenas para ações e namespaces que você liberou.' },
      { pergunta: 'Precisa enviar nossos logs para uma IA externa?', resposta: 'Dá para escolher o modelo e o que sai do seu ambiente. Mascaramos dados sensíveis e, quando necessário, usamos modelos com contrato que não treina com seus dados.' },
      { pergunta: 'Já temos Datadog ou New Relic. Serve?', resposta: 'Serve. O agente pode ler das ferramentas que vocês já pagam. Só sugerimos a stack aberta quando o custo da atual pesa.' },
    ],
    casos: ['aiops-no-kubernetes', 'plataforma-de-viagens-atendimento'],
    produto: 'aiops-e-atendimento',
  },
  {
    slug: 'devsecops',
    nome: 'DevSecOps',
    tituloSeo: 'DevSecOps: segurança no pipeline, segredos e hardening de containers',
    descricaoSeo:
      'Gestão de segredos, IAM e RBAC com o mínimo de permissão, varredura de vulnerabilidades no pipeline e hardening de containers e bancos.',
    chamada: 'Segurança no caminho da entrega, não numa auditoria uma vez por ano.',
    resumo:
      'Colocamos a segurança dentro do fluxo: segredos fora do código, permissões mínimas, imagens verificadas a cada build e bancos sem acesso público. Tudo com registro de quem mudou o quê.',
    sinais: [
      'Uma senha de produção já apareceu num commit ou num grupo de WhatsApp.',
      'Todo mundo usa a mesma conta de administrador da nuvem.',
      'O banco de dados aceita conexão de qualquer IP.',
      'Ninguém sabe quais dependências têm vulnerabilidade conhecida.',
    ],
    entregaveis: [
      { titulo: 'Cofre de segredos', texto: 'Segredos em cofre ou criptografados no Git, com rotação e revogação documentadas.' },
      { titulo: 'Identidade e permissões', texto: 'Contas individuais, MFA, papéis por função e contas de serviço com o mínimo necessário.' },
      { titulo: 'Varredura no pipeline', texto: 'Dependências, imagens e infraestrutura como código verificadas a cada build, com bloqueio do que é crítico.' },
      { titulo: 'Containers endurecidos', texto: 'Usuário não-root, sistema de arquivos somente leitura e políticas de rede entre serviços.' },
      { titulo: 'Bancos protegidos', texto: 'Sem IP público, conexão criptografada, backup com retenção e restauração testada.' },
      { titulo: 'Revisão de riscos', texto: 'Lista priorizada do que corrigir primeiro, com esforço e impacto de cada item.' },
    ],
    processo: [
      { titulo: 'Avaliação', texto: 'Leitura de contas, permissões, segredos, imagens e exposição pública.' },
      { titulo: 'Correções rápidas', texto: 'O que é crítico e barato de resolver sai na primeira semana.' },
      { titulo: 'Segurança no fluxo', texto: 'Verificações automáticas no pipeline e segredos fora do código.' },
      { titulo: 'Rotina', texto: 'Revisão periódica de acessos e alertas de configuração insegura.' },
    ],
    tecnologias: ['Sealed Secrets', 'External Secrets', 'Vault', 'Trivy', 'IAM', 'RBAC', 'NetworkPolicy', 'Cloud Armor', 'Cloudflare'],
    faq: [
      { pergunta: 'Vocês fazem teste de intrusão?', resposta: 'Não é o nosso foco. Trabalhamos no endurecimento e na automação de segurança da entrega. Quando você precisa de pentest, indicamos parceiros e corrigimos o que eles encontrarem.' },
      { pergunta: 'Isso atende à LGPD?', resposta: 'Ajuda bastante na parte técnica: controle de acesso, criptografia, registro e backup. A adequação completa também envolve processos e jurídico.' },
    ],
    casos: ['plataforma-de-viagens-atendimento', 'corretora-vps-para-kubernetes'],
  },
  {
    slug: 'agentes-de-ia',
    nome: 'Agentes de IA para empresas',
    tituloSeo: 'Agentes de IA para empresas: atendimento, vendas e operação com aprovação humana',
    descricaoSeo:
      'Agentes de IA que atendem no WhatsApp e no Instagram, qualificam leads, produzem conteúdo e executam tarefas na sua operação, com memória da empresa e aprovação antes de agir.',
    chamada: 'Uma equipe de IA que conhece sua empresa e pede autorização antes de agir.',
    resumo:
      'Criamos agentes que trabalham nos seus canais e sistemas: atendem clientes, qualificam vendas, escrevem conteúdo, acompanham cobranças e cuidam de tarefas de operação. Cada agente tem papel, memória da empresa e limites claros do que pode fazer sozinho.',
    sinais: [
      'O WhatsApp da empresa acumula mensagens sem resposta fora do horário.',
      'Leads chegam, mas ninguém faz o primeiro contato no mesmo dia.',
      'O time gasta horas em tarefas repetidas entre sistemas.',
      'Já testaram um chatbot que inventava respostas.',
    ],
    entregaveis: [
      { titulo: 'Agentes por função', texto: 'Atendimento, SDR, conteúdo, cobrança, operação: cada um com instruções, ferramentas e autonomia definidas.' },
      { titulo: 'Memória da empresa', texto: 'Um cérebro com produtos, preços, políticas e decisões, que os agentes consultam antes de responder.' },
      { titulo: 'Canais integrados', texto: 'WhatsApp, Instagram, e-mail e telefone conectados, com histórico único por cliente.' },
      { titulo: 'Aprovação antes de agir', texto: 'Mensagens novas, gastos e ações fora da rotina passam por você. O resto o agente resolve.' },
      { titulo: 'Integração com seus sistemas', texto: 'CRM, ERP, agenda e planilhas via API ou MCP, com permissões por agente.' },
      { titulo: 'Custo sob controle', texto: 'Teto de gasto por agente e por mês, escolha de modelo por tarefa e relatório de uso.' },
    ],
    processo: [
      { titulo: 'Mapa das tarefas', texto: 'Quais tarefas repetidas consomem mais tempo e quais têm risco baixo para começar.' },
      { titulo: 'Primeiro agente', texto: 'Um agente em produção em poucas semanas, com aprovação em tudo que ele fizer.' },
      { titulo: 'Confiança e autonomia', texto: 'O que ele acerta sempre passa a ser rotina. O resto continua com aprovação.' },
      { titulo: 'Equipe', texto: 'Novos agentes por função, compartilhando a mesma memória da empresa.' },
    ],
    tecnologias: ['Claude', 'OpenAI', 'Gemini', 'MCP', 'RAG', 'WhatsApp Cloud API', 'Instagram Graph API', 'PostgreSQL + pgvector'],
    faq: [
      { pergunta: 'O agente vai inventar resposta para o cliente?', resposta: 'Ele responde a partir da memória da empresa e diz que não sabe quando não sabe. Respostas fora da rotina vão para aprovação antes de sair.' },
      { pergunta: 'Qual modelo de IA vocês usam?', resposta: 'O que fizer mais sentido para cada tarefa: Claude, OpenAI ou Gemini, e é possível trocar sem refazer o agente.' },
      { pergunta: 'Os dados dos meus clientes ficam onde?', resposta: 'Num ambiente dedicado à sua empresa, operado pela ArbTech, com banco separado do de outros clientes. Os textos necessários para cada resposta são processados pelo modelo de IA escolhido.' },
      { pergunta: 'Funciona com o número de WhatsApp que já usamos?', resposta: 'Sim, pela API oficial do WhatsApp ou por conexão do aparelho, dependendo do volume e do tipo de mensagem.' },
    ],
    casos: ['central-de-agentes-no-oke', 'corretora-vps-para-kubernetes'],
    produto: 'central-de-agentes',
  },
]

export function servico(slug: string): Servico | undefined {
  return SERVICOS.find((s) => s.slug === slug)
}
