import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Serves the Vercel functions in /api during `npm run dev`, so the contact form
 * works locally exactly as it does in production. Keys come from .env.local.
 */
function vercelApiInDev(): Plugin {
  return {
    name: 'vercel-api-in-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const request = new Request(`http://localhost${req.originalUrl ?? '/api/contact'}`, {
            method: req.method,
            headers: req.headers as Record<string, string>,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
          });
          const mod = await server.ssrLoadModule('/api/contact.ts');
          const handler = mod[req.method ?? 'GET'];
          const response: Response = handler
            ? await handler(request)
            : new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await response.text());
        } catch (err) {
          server.config.logger.error(String(err));
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Dev API error' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Make .env / .env.local values (e.g. RESEND_API_KEY) visible to the dev API, server-side only.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [react(), vercelApiInDev()],
    server: { port: 5173 },
  };
});
