---
titulo: 'GitOps com Argo CD: o que muda quando o deploy vira commit'
descricao: 'Por que levar o estado da produção para o Git, como organizar o repositório com Kustomize e quais cuidados tomar com segredos e sincronização.'
data: 2026-12-04
tema: 'GitOps'
leitura: 6
---

Pergunte a um time qual versão está em produção agora. Se a resposta exige abrir o cluster ou perguntar para alguém, falta GitOps.

A ideia é simples: o repositório Git descreve como a produção deve estar. Uma ferramenta, no nosso caso o Argo CD, compara esse estado com o cluster e aplica a diferença. Ninguém mais roda `kubectl apply` à mão.

## O que muda no dia a dia

- **Deploy é pull request.** A mudança é revisada antes de chegar à produção, com o diff do que vai mudar.
- **O histórico é o Git.** Quem mudou, quando e por quê fica no log de commits.
- **Voltar é reverter.** Uma versão ruim volta com um `git revert`, ou escolhendo a revisão anterior no Argo CD.
- **Drift aparece.** Se alguém altera algo direto no cluster, o Argo CD mostra a aplicação como fora de sincronia.

## Como organizar o repositório

Usamos uma base comum e uma camada por ambiente, com Kustomize:

```text
base/
  deployment.yaml
  service.yaml
  kustomization.yaml
overlays/
  homologacao/kustomization.yaml
  producao/kustomization.yaml
```

A imagem de cada ambiente é trocada no overlay. O pipeline de CI constrói a imagem, publica com a tag do commit e atualiza o `newTag` do overlay. O Argo CD faz o resto.

## Segredos não vão em texto puro

O Git é o lugar do estado desejado, mas senha em texto puro não entra nele. Duas saídas que usamos:

- **Sealed Secrets:** o segredo é criptografado com a chave do cluster e só o cluster consegue abrir.
- **External Secrets:** o manifesto aponta para um cofre (Secret Manager, Vault, OCI Vault) e o operador busca o valor.

## Sincronização automática ou manual?

Depende do risco. Para aplicações sem estado, sincronização automática com auto-correção é ótima. Para bancos, mudanças de esquema e componentes críticos, preferimos sincronização manual: o Argo CD mostra o que vai mudar e uma pessoa aperta o botão.

Uma regra que evita sustos: não ligue a remoção automática de recursos (prune) sem antes conferir que tudo o que existe no cluster está no repositório.

## Resumo

GitOps tira o deploy da cabeça das pessoas e coloca no repositório. O ganho não é só velocidade: é saber exatamente o que está rodando e conseguir voltar. É assim que operamos todos os nossos ambientes, incluindo este site. Veja como fazemos em [Kubernetes e GitOps](/servicos/kubernetes-e-gitops/).
