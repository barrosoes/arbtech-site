import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://arbtech.com.br',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
})
