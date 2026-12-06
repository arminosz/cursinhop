import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';
import { createApp } from '../server.js';

const asset = path => new URL('../public/' + path, import.meta.url);

test('acervo, imagens e modelos oficiais preservados', () => {
  const context = vm.createContext({});
  for (const script of ['bank', 'practice', 'questions', 'imports']) {
    vm.runInContext(readFileSync(asset(script + '.js'), 'utf8'), context);
  }
  const { rows, originals, source, sizes } = vm.runInContext(`({
    rows: originalRows,
    originals: exam.length,
    source: initial.length + practice.length,
    sizes: Object.values(officialModels).map(model => model[1].length)
  })`, context);
  assert.equal(rows.length, 245);
  assert.ok(originals >= 6 && source >= 180);
  assert.deepEqual(Array.from(sizes), [90, 90, 90, 60]);
  const fragments = new Set();
  for (const { q } of rows) {
    assert.equal(q[3].length, 5);
    for (const field of [q[2], ...q[3]]) {
      assert.ok(field.trim() && !field.includes('[prova:'));
      for (const [, id] of field.matchAll(/\[recorte:(\d+)\]/g)) fragments.add(id);
    }
  }
  assert.equal(fragments.size, readdirSync(asset('questoes-img/')).length);
  for (const id of fragments) {
    assert.equal(readFileSync(asset('questoes-img/v1-' + id + '.webp')).toString('ascii', 8, 12), 'WEBP');
  }
});

test('senha compartilhada, acervo, métricas e imagens sobrevivem à reinicialização', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'caderno-test-'));
  const dbPath = join(dir, 'caderno.sqlite');
  let generated;
  let server;
  let base;
  let cookie;
  const app = async () => {
    server = createApp({ dbPath, onInitialPassword: password => { generated = password; } });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    base = 'http://127.0.0.1:' + server.address().port;
  };
  const stop = async () => {
    server.close();
    await once(server, 'close');
  };
  const get = (path, session = cookie) => fetch(base + path, { headers: session ? { Cookie: session } : {} });
  const post = (path, body, { session = cookie, origin = base, type = 'application/json' } = {}) =>
    fetch(base + path, {
      method: 'POST', headers: { Origin: origin, 'Content-Type': type, ...(session ? { Cookie: session } : {}) },
      body: type === 'application/json' ? JSON.stringify(body) : body
    });
  const sessionCookie = res => res.headers.get('set-cookie').split(';')[0];

  try {
    await app();
    assert.ok(generated.length >= 24);
    const index = await get('/');
    assert.match(await index.text(), /Caderno Aberto/);
    assert.equal((await get('/questions.js')).status, 200);
    assert.equal((await get('/questoes-img/v1-0.webp')).headers.get('content-type'), 'image/webp');
    assert.equal((await get('/data/caderno.sqlite')).status, 404);
    assert.equal((await get('/api/metrics')).status, 403);
    assert.deepEqual(await (await get('/api/team/session')).json(), { ok: false });
    assert.equal((await post('/api/team/login', { password: randomUUID() })).status, 403);
    assert.equal((await post('/api/team/login', { password: generated }, { origin: 'http://outro.local' })).status, 403);

    const login = await post('/api/team/login', { password: generated });
    assert.equal(login.status, 200);
    assert.match(login.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
    cookie = sessionCookie(login);
    assert.deepEqual(await (await get('/api/team/session')).json(), { ok: true });

    const image = readFileSync(asset('questoes-img/v1-0.webp'));
    const uploaded = await post('/api/media', image, { type: 'image/webp' });
    assert.equal(uploaded.status, 200);
    const imageId = (await uploaded.json()).id;
    const id = randomUUID();
    const question = { id, type: 'questao', data: [
      'Matemática', 'Funções', '$$x^2$$ [imagem:' + imageId + '|Figura]',
      ['1', '2', '3', '4', '5'], 0, 'Resolução', 'Frente', 'Verso',
      [['Frente adicional', 'Verso adicional']], ['UTFPR', '2027', 'Cursinho']
    ] };
    assert.equal((await post('/api/records', question, { session: '' })).status, 403);
    assert.equal((await post('/api/records', question)).status, 200);
    assert.equal((await post('/api/records', question)).status, 409);
    const revision = { id: 'rev-' + id, type: 'revision', data: question.data, base: '', version: randomUUID() };
    assert.equal((await post('/api/records', revision)).status, 200);
    const updated = { ...revision, base: revision.version, version: randomUUID() };
    assert.equal((await post('/api/records', updated)).status, 200);
    assert.equal((await post('/api/records', updated)).status, 409);

    const postId = randomUUID();
    assert.equal((await post('/api/records', { id: postId, type: 'post', data: ['Estudos', 'Post', 'Dica'] })).status, 200);
    assert.equal((await post('/api/records', { id: 'post-' + postId, type: 'postEdit', version: randomUUID(), data: ['Estudos', 'Revisado', 'Dica'] })).status, 200);
    const hidden = { id: 'visibility:post:' + postId, type: 'visibility', version: randomUUID(), data: true };
    assert.equal((await post('/api/records', hidden)).status, 200);
    assert.equal((await post('/api/records', { ...hidden, base: hidden.version, version: randomUUID(), data: false })).status, 200);
    assert.equal((await post('/api/records', { id: randomUUID(), type: 'evento', data: ['2027-01-12', 'Aulão', 'Revisão'] })).status, 200);
    const event = { id: randomUUID(), kind: 'simulado', group: 'Matemática', result: 'acerto' };
    assert.equal((await post('/api/activity', event, { session: '' })).status, 204);
    assert.equal((await post('/api/activity', event, { session: '' })).status, 204);

    const previous = cookie;
    const password = randomUUID();
    const changed = await post('/api/team/password', { current: generated, next: password });
    assert.equal(changed.status, 200);
    cookie = sessionCookie(changed);
    assert.equal((await get('/api/metrics', previous)).status, 403);
    await stop();
    generated = null;
    await app();
    assert.equal(generated, null);
    const persisted = await (await get('/api/records', '')).json();
    assert.equal(persisted.length, 6);
    assert.deepEqual(persisted.find(item => item.id === question.id).data, question.data);
    assert.equal(persisted.find(item => item.id === hidden.id).data, false);
    const download = await get('/media/' + imageId, '');
    assert.deepEqual(Buffer.from(await download.arrayBuffer()), image);
    assert.deepEqual(await (await get('/api/metrics')).json(), [{ kind: 'simulado', group: 'Matemática', counts: { acerto: 1 } }]);
    const newSession = await post('/api/team/login', { password });
    assert.equal(newSession.status, 200);
    assert.equal((await post('/api/team/logout', {}, { session: cookie })).status, 200);
    assert.equal((await get('/api/metrics')).status, 403);
  } finally {
    if (server?.listening) await stop();
    rmSync(dir, { recursive: true, force: true });
  }
});
