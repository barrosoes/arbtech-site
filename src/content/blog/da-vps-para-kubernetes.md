---
titulo: 'Da VPS para Kubernetes: quando vale a pena e como migrar sem parar a operação'
descricao: 'Os sinais de que a VPS ficou pequena, o que muda no dia a dia com Kubernetes e um roteiro de migração em ondas, com plano de volta.'
data: 2026-12-10
tema: 'Kubernetes'
leitura: 7
---

Muita aplicação boa nasce numa VPS. Uma máquina, Docker Compose, um proxy na frente e pronto: está no ar. O problema aparece depois, quando a aplicação cresce e passa a ter um worker, uma fila, um banco, uma interface separada e um script de deploy que só uma pessoa sabe rodar.

Este texto é o roteiro que usamos para tirar uma aplicação dessa situação e levar para Kubernetes, sem parar a operação no caminho.

## Quando a VPS deixa de ser suficiente

Kubernetes não é melhor por ser Kubernetes. Para uma aplicação pequena, uma VPS bem cuidada pode ser a escolha certa. Os sinais de que ela ficou pequena costumam ser estes:

- **Deploy depende de uma pessoa.** Se a publicação é um script rodado à mão, o conhecimento está na cabeça de alguém, não no repositório.
- **Tudo cai junto.** API, worker e banco disputam a mesma CPU. Um vídeo sendo processado deixa a API lenta.
- **Backup sem teste.** Existe um dump do banco, mas ninguém restaurou para ver se funciona.
- **Nenhuma volta de versão.** Se a versão nova quebra, voltar é refazer o deploy anterior na mão.

Se dois desses aparecem juntos, vale planejar a mudança.

## O que muda com Kubernetes

O ganho principal não é escala. É previsibilidade.

1. **O estado desejado fica escrito.** Cada aplicação vira um conjunto de manifests: quantas réplicas, quanta memória, qual imagem, quais variáveis.
2. **O deploy vira commit.** Com GitOps, o Argo CD compara o que está no Git com o que está no cluster e aplica a diferença. Voltar uma versão é reverter um commit.
3. **Cada peça tem seu limite.** O worker que processa vídeo não rouba memória da API, porque cada um tem seus recursos reservados.
4. **Falhas se resolvem sozinhas.** Um processo que trava é reiniciado pela probe de saúde, sem ninguém acordar de madrugada.

## Roteiro de migração em ondas

### 1. Containerizar sem mudar a aplicação

Cada componente ganha um Dockerfile multi-stage, com usuário não-root, e é validado localmente com um `docker-compose` igual ao de produção. Nesta etapa a aplicação não muda; só passa a ser empacotada de forma reprodutível.

### 2. Escrever os manifests

Namespace, deployments, services, ingress com certificado automático, probes e limites de recursos. Banco e fila podem ficar no próprio cluster, em StatefulSet com volume persistente, quando o volume de dados é moderado e o custo de um banco gerenciado não se justifica.

```yaml
readinessProbe:
  httpGet: { path: /health, port: 3000 }
  periodSeconds: 10
resources:
  requests: { cpu: 100m, memory: 256Mi }
  limits: { memory: 512Mi }
```

### 3. Ensaiar com uma cópia dos dados

Antes de qualquer virada, restauramos um backup da produção no cluster novo e rodamos a aplicação contra ele. Isso testa duas coisas de uma vez: a migração e o próprio backup.

### 4. Virar em uma janela combinada

A virada é curta: congelar escrita, último dump, restauração no cluster, troca do DNS. O plano de volta é simples e foi ensaiado: o DNS aponta de novo para a VPS, que continua intacta até a estabilização.

### 5. Estabilizar e desligar a VPS

Depois de alguns dias em produção, com backups diários conferidos e métricas estáveis, a VPS é desligada. Não antes.

## O que costuma dar errado

- **Arquivos no disco local.** Uploads gravados na pasta da aplicação precisam ir para um volume persistente ou para armazenamento de objetos.
- **Horário e fuso.** Containers vêm em UTC. Rotinas agendadas precisam declarar o fuso.
- **Segredos.** Copiar o `.env` para dentro da imagem é o erro mais comum. Segredos vão para o cluster, criptografados.

## Resumo

Migrar não é sobre a ferramenta. É sobre sair de um estado que só uma pessoa entende para um estado escrito, revisado e reversível. Kubernetes com GitOps é uma forma de chegar lá. Se o seu ambiente está nesse ponto, o [diagnóstico](/diagnostico/) é o primeiro passo.
