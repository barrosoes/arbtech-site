---
titulo: 'Agentes de IA com aprovação humana: autonomia sem perder o controle'
descricao: 'Como desenhar agentes de IA que trabalham sozinhos na rotina e pedem autorização no que importa, com exemplos de atendimento e de operação de infraestrutura.'
data: 2026-12-08
tema: 'Agentes de IA'
leitura: 6
---

A pergunta que mais ouvimos sobre agentes de IA é: "e se ele fizer besteira?". É a pergunta certa. Um agente que responde clientes ou mexe em servidores age em nome da empresa. A resposta não é desligar a autonomia, e sim desenhar onde ela começa e onde termina.

## Três níveis de ação

Separamos tudo o que um agente pode fazer em três grupos:

1. **Ler e preparar.** Consultar a memória da empresa, buscar o histórico do cliente, ler eventos e logs, escrever um rascunho. Não tem efeito externo, então o agente faz sozinho.
2. **Rotina conhecida.** Responder uma dúvida que já tem resposta aprovada, confirmar um horário, reiniciar um serviço que tem runbook. O agente faz sozinho, e tudo fica registrado.
3. **Novo, caro ou irreversível.** Mandar uma proposta, dar desconto, gastar dinheiro, alterar produção. O agente prepara e para. Uma pessoa aprova, edita ou recusa.

O segredo está no terceiro grupo: o agente não fica bloqueado esperando. Ele entrega o trabalho pronto, com contexto, e a decisão leva segundos.

## Exemplo 1: atendimento no WhatsApp

Um cliente pergunta o preço de um serviço. O agente de atendimento consulta o Cérebro da empresa, onde estão a tabela e as condições, e responde. Isso é rotina.

Agora o cliente pede um desconto. O agente não inventa uma condição. Ele monta a resposta com o contexto da conversa e manda para aprovação: "Cliente pediu 10% para fechar hoje; histórico de duas compras; sugestão de resposta abaixo". O dono aprova pelo celular e a mensagem sai.

## Exemplo 2: operação de infraestrutura

Um pod entra em reinício contínuo no cluster. O agente de operação lê os eventos, os logs e a configuração do deployment com ferramentas somente leitura e escreve a causa provável. Até aqui, nenhum risco.

Para corrigir, ele gera um plano: o que vai mudar, em que ordem e como voltar se der errado. O botão "Aprovar e executar" é o único caminho para a escrita, e mesmo depois dele o agente só pode agir nos namespaces e nas ações que foram liberados.

## O que faz a autonomia crescer com segurança

- **Registro de tudo.** Cada ação tem quem pediu, quem aprovou e o que mudou.
- **Aprender com o ajuste.** Quando você edita uma resposta antes de aprovar, essa edição vira referência para a próxima.
- **Promover o que acerta sempre.** Se um tipo de resposta foi aprovado sem ajuste muitas vezes, ele pode virar rotina. A decisão é sua.
- **Teto de custo.** Cada agente tem limite de gasto mensal com IA, com aviso antes de chegar lá.

## Resumo

Agente bom não é o que faz tudo sozinho. É o que sabe a diferença entre rotina e decisão. É assim que operamos a [Central de Agentes](/produtos/central-de-agentes/) e construímos o [agente de AIOps](/produtos/aiops-e-atendimento/), e é o que levamos para os projetos de [agentes de IA](/servicos/agentes-de-ia/) dos clientes.
