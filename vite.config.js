import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleContactSubmission } from './server/api.js';

// Custom Vite plugin to handle /api/contact and /api/send-appointment during dev
function contactFormDevApiPlugin() {
  return {
    name: 'contact-form-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method === 'POST' && (req.url === '/api/contact' || req.url === '/api/send-appointment')) {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });

          req.on('end', async () => {
            res.setHeader('Content-Type', 'application/json');
            try {
              const data = JSON.parse(body || '{}');
              const result = await handleContactSubmission(data);
              res.statusCode = 200;
              res.end(JSON.stringify(result));
            } catch (err) {
              res.statusCode = err.status || 500;
              res.end(JSON.stringify({
                success: false,
                message: err.message || 'Error processing request.'
              }));
            }
          });
          return;
        }

        if (req.method === 'GET' && req.url === '/api/health') {
          res.setHeader('Content-Type', 'application/json');
          res.statusCode = 200;
          res.end(JSON.stringify({ status: 'ok', mode: 'vite-dev' }));
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), contactFormDevApiPlugin()],
  server: {
    port: 3000,
    host: true
  }
});

