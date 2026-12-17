import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'social-preview',
    transformIndexHtml(html) {
      // Netlify provides the production site URL at build time.
      return html.replace('__SITE_ORIGIN__', (process.env.URL || '').replace(/\/$/, ''));
    },
  }],
  esbuild: { jsx: 'automatic' },
  server: { port: 5173 },
});
