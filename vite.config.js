import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { onRequestPost } from './functions/api/contact.js';

const root = dirname(fileURLToPath(import.meta.url));

function localContactApi() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/contact' || req.method !== 'POST') {
          next();
          return;
        }

        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }

        const request = new Request('http://localhost/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: Buffer.concat(chunks),
        });
        const response = await onRequestPost({ request });

        res.statusCode = response.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [localContactApi()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: process.env.CHOKIDAR_USEPOLLING === 'true',
    },
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        privacidad: resolve(root, 'privacidad.html'),
        terminos: resolve(root, 'terminos.html'),
      },
    },
  },
});
