# Site da ArbTech

Site institucional em Astro (estático), servido por nginx no OKE em `arbtech.com.br`.

- `src/data/`: serviços, produtos, casos e contatos (`site.ts`). Os textos das páginas vêm daqui.
- `src/content/blog/`: artigos em Markdown.
- `src/scripts/cena3d/`: cenas 3D (three.js) da abertura, das seis frentes e da chamada final. Carregam só perto da tela;
  sem WebGL ou com economia de dados a página funciona sem elas (classe `sem-3d`).
- `public/sons/`: sons da abertura, recortados do vídeo por `scripts/recortar-sons.sh`. Só carregam quando o visitante liga.
- Desenvolvimento: Node 24 (`nvm use 24`), `pnpm install`, `pnpm dev`. Verificação: `pnpm astro check && pnpm build`.
- Imagem: `docker build -t docker.io/barrosoes/arbtech-site:<tag> .` (porta 8080, `/healthz`).
- Deploy: `k8s/` via Argo CD (`k8s/argocd-application.yaml`). O Ingress divide os hosts com o CRM:
  `/api`, `/crm`, `/imovel` e `/privacidade` continuam no CRM; a vitrine de imóveis vai para `vitrine.arbtech.com.br`.
