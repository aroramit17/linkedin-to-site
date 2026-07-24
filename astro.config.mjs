import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// 👉 Change `site` to your real URL once you know it (your custom domain or the
// free https://<project>.vercel.app one). It powers the canonical links.
export default defineConfig({
  site: 'https://your-site.vercel.app',
  output: 'static',
  integrations: [react()],
  build: {
    format: 'file',
  },
});
