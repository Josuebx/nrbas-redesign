import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.nrbas.no',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true },
});
