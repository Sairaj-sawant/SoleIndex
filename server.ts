import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parsePathToView, resolveRedirect } from './src/utils/routing.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function isAssetOrInternalRequest(reqPath: string): boolean {
  if (
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/api/')
  ) {
    return true;
  }
  return /\.[a-zA-Z0-9]{1,8}$/.test(reqPath);
}

function getParsedUrl(originalUrl: string): { pathname: string; search: string } {
  const parsed = new URL(originalUrl, 'http://127.0.0.1');
  return {
    pathname: parsed.pathname,
    search: parsed.search,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);

  // 1. Apply HTTP 301 Permanent & 302 Temporary Redirects on page routes
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return next();
    }

    const { pathname: rawPath, search: rawSearch } = getParsedUrl(req.originalUrl);

    // Allow /index.html -> 301 / while letting real static assets pass through
    if (rawPath !== '/index.html' && isAssetOrInternalRequest(rawPath)) {
      return next();
    }

    const redirectRule = resolveRedirect(rawPath, rawSearch);
    if (redirectRule) {
      return res.redirect(redirectRule.status, redirectRule.target);
    }

    return next();
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      const { pathname, search } = getParsedUrl(req.originalUrl);
      if (isAssetOrInternalRequest(pathname)) {
        return next();
      }

      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const resolvedView = parsePathToView(pathname, search);
        const statusCode = resolvedView.page === 'not-found' ? 404 : 200;

        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
      })
    );

    app.get('*', (req, res) => {
      const { pathname, search } = getParsedUrl(req.originalUrl);
      const indexPath = path.resolve(distDir, 'index.html');
      const resolvedView = parsePathToView(pathname, search);
      const statusCode = resolvedView.page === 'not-found' ? 404 : 200;
      res.status(statusCode).sendFile(indexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SoleIndex server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
