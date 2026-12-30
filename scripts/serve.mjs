import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};
export async function startServer({ directory = 'dist', port = 0 } = {}) {
  const root = await realpath(directory);
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(
        new URL(req.url ?? '/', 'http://localhost').pathname,
      );
      let path = resolve(root, `.${pathname}`);
      if (path !== root && !path.startsWith(root + sep)) {
        res.writeHead(403).end();
        return;
      }
      let info = await stat(path).catch(() => null);
      if (info?.isDirectory()) {
        if (!pathname.endsWith('/')) {
          res.writeHead(301, { Location: `${pathname}/` }).end();
          return;
        }
        path = resolve(path, 'index.html');
        info = await stat(path).catch(() => null);
      }
      let status = 200;
      if (!info?.isFile()) {
        path = resolve(root, '404.html');
        status = 404;
      }
      const actual = await realpath(path);
      if (!actual.startsWith(root + sep)) {
        res.writeHead(403).end();
        return;
      }
      let body = await readFile(actual);
      const type = types[extname(actual)] ?? 'application/octet-stream';
      const headers = {
        'Content-Type': type,
        'Cache-Control': actual.includes(`${sep}_astro${sep}`)
          ? 'public, max-age=31536000, immutable'
          : 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      };
      if (
        /text\/|javascript|xml/.test(type) &&
        req.headers['accept-encoding']?.includes('gzip')
      ) {
        body = gzipSync(body);
        headers['Content-Encoding'] = 'gzip';
        headers.Vary = 'Accept-Encoding';
      }
      headers['Content-Length'] = String(body.length);
      res.writeHead(status, headers);
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(500).end('Unable to serve file');
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  const address = server.address();
  return {
    origin: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  };
}
if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  const flag = process.argv.indexOf('--port');
  const server = await startServer({
    port: flag >= 0 ? Number(process.argv[flag + 1]) : 4173,
  });
  console.log(`Static production server: ${server.origin}`);
  process.once('SIGTERM', () => server.close());
  process.once('SIGINT', () => server.close());
}
