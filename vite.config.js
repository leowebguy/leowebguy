import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = dirname(fileURLToPath(import.meta.url));

function adminSlashRedirectPlugin() {
  return {
    name: 'admin-slash-redirect',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/admin') {
          res.writeHead(302, { Location: '/admin/' });
          res.end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [adminSlashRedirectPlugin(), react()],
    publicDir: 'public',
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: resolve(rootDir, 'index.html'),
          admin: resolve(rootDir, 'admin/index.html'),
        },
      },
    },
    define: {
      'process.env.VITE_EMAIL_API_URL': JSON.stringify(env.VITE_EMAIL_API_URL || ''),
      'process.env.VITE_EMAIL_API_KEY': JSON.stringify(env.VITE_EMAIL_API_KEY || ''),
      'process.env.VITE_EMAIL_TO': JSON.stringify(env.VITE_EMAIL_TO || ''),
    },
    server: {
      port: 3000,
      open: true,
      watch: {
        usePolling: true,
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
    },
  };
});
