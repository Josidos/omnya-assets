// Local preview only. Serve site/ at the root so all original asset URLs resolve.
import { createServer } from 'node:http';
import { createReadStream, realpathSync } from 'node:fs';
import { stat, realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { spawn } from 'node:child_process';

const root = realpathSync(fileURLToPath(new URL('./site/', import.meta.url)));
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json',
  '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon',
  '.hdr': 'application/octet-stream'
};
const server = createServer(async (req, res) => {
  const fail = (status, headers = {}) => res.writeHead(status, headers).end();
  if (!['GET', 'HEAD'].includes(req.method)) return fail(405, {Allow: 'GET, HEAD'});
  if (!/^127\.0\.0\.1(:\d+)?$|^localhost(:\d+)?$/.test(req.headers.host || '')) return fail(400);
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const requested = decodeURIComponent(url.pathname);
    if (!requested.startsWith('/') || /[\\\x00]/.test(requested)) return fail(400);
    let file = await realpath(resolve(root, '.' + requested));
    if (file !== root && !file.startsWith(root + sep)) return fail(403);
    let info = await stat(file);
    if (info.isDirectory()) {
      if (!url.pathname.endsWith('/')) return fail(308, {Location: url.pathname + '/' + url.search});
      file = await realpath(resolve(file, 'index.html'));
      if (!file.startsWith(root + sep)) return fail(403);
      info = await stat(file);
    }
    if (!info.isFile()) return fail(404);
    res.setHeader('Content-Type', types[extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Accept-Ranges', 'bytes');
    const size = info.size;
    let start = 0, end = size - 1;
    if (req.headers.range) {
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      const invalid = () => fail(416, {'Content-Range': 'bytes */' + size});
      if (!range || !(range[1] || range[2])) return invalid();
      start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
      if (start > end || start >= size) return invalid();
      res.statusCode = 206;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD' || !size) return res.end();
    await pipeline(createReadStream(file, {start, end}), res);
  } catch (err) {
    if (res.headersSent || res.destroyed) return;
    fail(err instanceof URIError ? 400 : 404);
  }
});
server.on('error', err => {console.error(err.message); process.exitCode = 1;});
server.listen(Number(process.env.PORT || 0), '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  console.log('Seven projects  ' + url + '\nAlta Selva      ' + url + 'demo/alta-selva/\nCtrl+C to stop');
  if (process.argv.includes('--open')) {
    const [program, ...args] = process.platform === 'win32' ? ['cmd.exe','/c','start','',url] :
      process.platform === 'darwin' ? ['open',url] : ['xdg-open',url];
    spawn(program, args, {stdio:'ignore',detached:true}).on('error',()=>console.log('Open '+url)).unref();
  }
});
