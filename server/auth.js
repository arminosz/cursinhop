import { createHash, randomBytes, scrypt, scryptSync, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const sessionAge = 4 * 60 * 60;
const cookieName = 'caderno-equipe';
const digest = value => createHash('sha256').update(value).digest('hex');

function passwordHash(password) {
  const salt = randomBytes(16).toString('hex');
  return salt + ':' + scryptSync(password, salt, 64).toString('hex');
}

async function passwordMatches(password, record) {
  if (typeof password !== 'string' || password.length > 200) return false;
  const [salt, expected] = record.split(':');
  const hash = await derive(password, salt, 64);
  return timingSafeEqual(hash, Buffer.from(expected, 'hex'));
}

function cookie(token, secure, maxAge) {
  return cookieName + '=' + token + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + maxAge +
    (secure ? '; Secure' : '');
}

export function teamAuth(db, onInitialPassword) {
  const current = db.prepare('SELECT password FROM team WHERE id = 1');
  const initialize = db.prepare('INSERT OR IGNORE INTO team VALUES (1, ?)');
  if (!current.get()) {
    const password = randomBytes(18).toString('base64url');
    if (initialize.run(passwordHash(password)).changes) onInitialPassword(password);
  }

  const getSession = db.prepare('SELECT 1 FROM sessions WHERE token = ? AND expires > ?');
  const addSession = db.prepare('INSERT INTO sessions VALUES (?, ?)');
  const dropSession = db.prepare('DELETE FROM sessions WHERE token = ?');
  const expireSessions = db.prepare('DELETE FROM sessions WHERE expires <= ?');
  const change = db.prepare('UPDATE team SET password = ? WHERE id = 1 AND password = ?');
  const attempts = new Map();

  function sessionKey(req) {
    const token = (req.headers.cookie || '').match(/(?:^|;\s*)caderno-equipe=([a-f0-9]{64})(?:;|$)/)?.[1];
    return token ? digest(token) : '';
  }

  function allowed(req) {
    const now = Date.now();
    for (const [key, value] of attempts) {
      if (value.until <= now) attempts.delete(key);
    }
    const key = req.socket.remoteAddress || 'local';
    if (!attempts.has(key)) {
      if (attempts.size >= 2048) return false;
      attempts.set(key, { count: 0, until: now + 60_000 });
    }
    return ++attempts.get(key).count <= 12;
  }

  function loginCookie(secure) {
    const token = randomBytes(32).toString('hex');
    const now = Date.now();
    expireSessions.run(now);
    addSession.run(digest(token), now + sessionAge * 1000);
    return cookie(token, secure, sessionAge);
  }

  return {
    allowed,
    hasSession: req => Boolean(getSession.get(sessionKey(req), Date.now())),
    async login(password, secure) {
      const record = current.get().password;
      if (!(await passwordMatches(password, record)) || current.get().password !== record) return null;
      return loginCookie(secure);
    },
    logout(req, secure) {
      dropSession.run(sessionKey(req));
      return cookie('', secure, 0);
    },
    async changePassword(old, next, secure) {
      if (typeof next !== 'string' || next.length < 12 || next.length > 200 || next === old) {
        return { status: 400, error: 'Escolha uma senha diferente com 12 a 200 caracteres.' };
      }
      const record = current.get().password;
      if (!(await passwordMatches(old, record))) return { status: 403, error: 'A senha atual está incorreta.' };
      const replacement = passwordHash(next);
      db.exec('BEGIN IMMEDIATE');
      try {
        if (!change.run(replacement, record).changes) {
          db.exec('ROLLBACK');
          return { status: 409, error: 'A senha já foi alterada. Entre novamente.' };
        }
        db.exec('DELETE FROM sessions');
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
      return { status: 200, cookie: loginCookie(secure) };
    }
  };
}
