import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { teamAuth } from './server/auth.js';
import { openStore } from './server/store.js';
import { isUUID, validMetric, validRecord } from './server/validation.js';

const publicDir = new URL('./public/', import.meta.url);
const defaultDb = fileURLToPath(new URL('./data/caderno.sqlite', import.meta.url));
const assetType = {
  '.js': 'text/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp'
};
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
  "img-src 'self' data: blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'";

function json(res, status, value, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(JSON.stringify(value));
}

function fail(res, status, message) {
  json(res, status, { error: message });
}

async function readBody(req, limit) {
  if (Number(req.headers['content-length']) > limit) {
    throw Object.assign(new Error('Envio acima do limite.'), { status: 413 });
  }
  const parts = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) {
      req.resume();
      throw Object.assign(new Error('Envio acima do limite.'), { status: 413 });
    }
    parts.push(chunk);
  }
  return Buffer.concat(parts, size);
}

async function readJson(req, limit) {
  const body = await readBody(req, limit);
  try {
    return JSON.parse(body.toString('utf8'));
  } catch {
    throw Object.assign(new Error('JSON inválido.'), { status: 400 });
  }
}

function getOrigin(value) {
  if (!value) return null;
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('PUBLIC_ORIGIN deve conter apenas o esquema, o domínio e a porta se houver.');
  }
  return url.origin;
}

function writeOrigin(req, publicOrigin) {
  const origin = req.headers.origin;
  const fetchSite = req.headers['sec-fetch-site'];
  if (!origin || (fetchSite && fetchSite !== 'same-origin')) return null;
  if (publicOrigin) return origin === publicOrigin ? origin : null;

  const scheme = req.socket.encrypted ? 'https' : 'http';
  if (origin === scheme + '://' + req.headers.host) return origin;

  // Behind a TLS proxy, Node sees the upstream URL and the browser sees HTTPS.
  // Fetch Metadata describes the browser's connection to the public URL.
  if (fetchSite !== 'same-origin') return null;
  const url = URL.parse(origin);
  return url?.protocol === 'https:' && url.origin === origin ? origin : null;
}

function staticFile(req, res, path) {
  const file = path === '/' ? 'index.html' : path.slice(1);
  const fragment = /^questoes-img\/v1-\d+\.webp$/.test(file);
  const script = /^(?:(?:app|bank|practice|questions|imports|media|study)\.js|vendor\/katex\.js)$/.test(file);
  if (file !== 'index.html' && !fragment && !script) return fail(res, 404, 'Página indisponível.');
  if (!['GET', 'HEAD'].includes(req.method)) return fail(res, 405, 'Método indisponível.');

  let content;
  try {
    content = readFileSync(new URL(file, publicDir));
  } catch (error) {
    if (error.code === 'ENOENT') return fail(res, 404, 'Arquivo indisponível.');
    throw error;
  }
  const extension = fragment ? '.webp' : script ? '.js' : '.html';
  res.writeHead(200, {
    'Content-Type': assetType[extension],
    'Content-Length': content.length,
    'Cache-Control': fragment ? 'public, max-age=86400' : 'no-cache',
    ...(extension === '.html' ? { 'Content-Security-Policy': csp } : {})
  });
  res.end(req.method === 'HEAD' ? undefined : content);
}

export function createApp({
  dbPath = defaultDb,
  publicOrigin = null,
  onInitialPassword = password => console.log('Senha inicial da equipe: ' + password)
} = {}) {
  const origin = getOrigin(publicOrigin);
  const store = openStore(dbPath);
  const auth = teamAuth(store.db, onInitialPassword);

  const server = createServer({ requestTimeout: 60_000 }, async (req, res) => {
    try {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'same-origin');
      if (!req.url?.startsWith('/') || req.url.startsWith('//')) {
        return fail(res, 400, 'Endereço inválido.');
      }
      const { pathname } = new URL(req.url, 'http://localhost');
      if (pathname === '/health' && req.method === 'GET') return json(res, 200, { ok: true });

      if (/^\/media\/[a-f0-9-]{36}$/.test(pathname) && ['GET', 'HEAD'].includes(req.method)) {
        const bytes = store.getMedia(pathname.slice(7));
        if (!bytes) return fail(res, 404, 'Imagem indisponível.');
        res.writeHead(200, {
          'Content-Type': 'image/webp',
          'Content-Length': bytes.length,
          'Cache-Control': 'public, max-age=31536000, immutable'
        });
        return res.end(req.method === 'HEAD' ? undefined : bytes);
      }
      if (!pathname.startsWith('/api/')) return staticFile(req, res, pathname);

      const authorizedOrigin = req.method === 'POST' ? writeOrigin(req, origin) : null;
      if (req.method === 'POST' && !authorizedOrigin) {
        return fail(res, 403, 'Origem da solicitação não autorizada.');
      }
      const secure = authorizedOrigin?.startsWith('https://') ?? false;
      const type = req.headers['content-type']?.split(';')[0].toLowerCase();
      if (pathname === '/api/records' && req.method === 'GET') return json(res, 200, store.listRecords());
      if (pathname === '/api/team/session' && req.method === 'GET') {
        return json(res, 200, { ok: auth.hasSession(req) });
      }
      if (pathname === '/api/team/logout' && req.method === 'POST') {
        return json(res, 200, { ok: false }, { 'Set-Cookie': auth.logout(req, secure) });
      }
      if (pathname === '/api/team/login' && req.method === 'POST') {
        if (type !== 'application/json') return fail(res, 415, 'Envie a senha em JSON.');
        if (!auth.allowed(req)) return fail(res, 429, 'Aguarde um minuto para tentar novamente.');
        const body = await readJson(req, 4096);
        const cookie = await auth.login(body?.password, secure);
        if (!cookie) return fail(res, 403, 'Senha incorreta.');
        return json(res, 200, { ok: true }, { 'Set-Cookie': cookie });
      }
      if (pathname === '/api/activity' && req.method === 'POST') {
        if (type !== 'application/json') return fail(res, 415, 'Envie a atividade em JSON.');
        const event = await readJson(req, 2048);
        if (!validMetric(event)) return fail(res, 400, 'Atividade inválida.');
        store.addMetric(event);
        res.writeHead(204, { 'Cache-Control': 'no-store' });
        return res.end();
      }

      const protectedPaths = ['/api/records', '/api/media', '/api/metrics', '/api/team/password'];
      if (!protectedPaths.includes(pathname)) return fail(res, 404, 'Página indisponível.');
      if (!auth.hasSession(req)) return fail(res, 403, 'Entre na área da equipe.');
      if (pathname === '/api/metrics' && req.method === 'GET') return json(res, 200, store.totals());
      if (req.method !== 'POST' || pathname === '/api/metrics') {
        return fail(res, 405, 'Método indisponível.');
      }
      if (pathname === '/api/media') {
        if (type !== 'image/webp') return fail(res, 415, 'Envie uma imagem WebP.');
        const image = await readBody(req, 8 * 1024 * 1024);
        if (image.length < 20 || image.toString('ascii', 0, 4) !== 'RIFF' ||
          image.toString('ascii', 8, 12) !== 'WEBP' || image.readUInt32LE(4) !== image.length - 8) {
          return fail(res, 400, 'Imagem WebP inválida.');
        }
        if (!auth.hasSession(req)) return fail(res, 403, 'Entre na área da equipe.');
        const id = randomUUID();
        store.putMedia(id, image);
        return json(res, 200, { id });
      }
      if (type !== 'application/json') return fail(res, 415, 'Envie os dados em JSON.');
      if (pathname === '/api/team/password') {
        if (!auth.allowed(req)) return fail(res, 429, 'Aguarde um minuto para tentar novamente.');
        const body = await readJson(req, 4096);
        if (!auth.hasSession(req)) return fail(res, 403, 'Entre na área da equipe.');
        const result = await auth.changePassword(body?.current, body?.next, secure);
        if (result.error) return fail(res, result.status, result.error);
        return json(res, 200, { ok: true }, { 'Set-Cookie': result.cookie });
      }
      const row = await readJson(req, 440_000);
      if (!validRecord(row)) return fail(res, 400, 'Dados inválidos. Confira os campos.');
      if (!auth.hasSession(req)) return fail(res, 403, 'Entre na área da equipe.');
      if (!store.saveRecord(row)) return fail(res, 409, 'Este item foi alterado. Atualize a página.');
      return json(res, 200, { saved: true });
    } catch (error) {
      if (!error.status) console.error(error);
      if (!res.headersSent) fail(res, error.status || 500, error.status ? error.message : 'Erro interno.');
      else res.destroy();
    }
  });

  server.once('close', () => store.db.close());
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Defina uma porta válida.');
  const server = createApp({
    dbPath: process.env.SQLITE_PATH || defaultDb,
    publicOrigin: process.env.PUBLIC_ORIGIN
  });
  server.listen(port, '0.0.0.0', () => console.log('Caderno Aberto pronto na porta ' + port + '.'));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close());
}
