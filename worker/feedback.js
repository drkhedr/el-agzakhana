// Feature requests and bug reports from players, and the private list at /inbox/ where the developer reads them
import { DurableObject } from 'cloudflare:workers';
import { reply } from './reply.js';

// SHA-256 of the key in the developer's private inbox link. The key itself is random and is never stored here. README says how to change it.
const INBOX_KEY_SHA256 = '49e044b946863718b9cd3da833b2f80521d7c50274a29824a5372d8a8a73f10e';
const KINDS = ['idea', 'bug'], MIN = 5, MAX = 1000, MAX_BODY = 8192;
const HOUR = 3600e3, DAY = 24 * HOUR, PER_SENDER = 5, PER_DAY = 300, KEEP = 5000;

const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const isOwner = async request => (await sha256((request.headers.get('Authorization') || '').replace(/^Bearer /, ''))) === INBOX_KEY_SHA256;

async function readBody(request) {
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return null;
  // Counted while reading, because Content-Length can be missing or wrong
  const parts = []; let size = 0;
  for await (const chunk of request.body || []) { size += chunk.byteLength; if (size > MAX_BODY) return null; parts.push(chunk); }
  try { const b = JSON.parse(await new Blob(parts).text()); return b && typeof b === 'object' ? b : null; } catch { return null; }
}

export class Feedback extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.recent = new Map(); // senders are counted in memory only, so no network address is ever stored
    this.sql.exec(`CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL, lang TEXT NOT NULL, device TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS messages_at ON messages (at)`);
  }
  async fetch(request) {
    if (request.method === 'POST') {
      const origin = request.headers.get('Origin');
      if (origin && origin !== new URL(request.url).origin) return reply({ error: 'origin' }, 403);
      const b = await readBody(request);
      if (!b) return reply({ error: 'invalid' }, 400);
      if (b.website) return reply({ ok: true }); // a field people cannot see, so only a bot fills it in
      const text = typeof b.text === 'string' ? b.text.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim() : '';
      if (!KINDS.includes(b.kind) || text.length < MIN || text.length > MAX) return reply({ error: 'invalid' }, 400);
      const device = b.kind === 'bug' ? (request.headers.get('User-Agent') || '').slice(0, 300) : '';
      const result = this.add({ kind: b.kind, text, lang: b.lang === 'ar' ? 'ar' : 'en', device }, request.headers.get('CF-Connecting-IP') || '');
      return result === 'ok' ? reply({ ok: true }) : reply({ error: result }, 429);
    }
    if (!await isOwner(request)) return reply({ error: 'key' }, 401);
    if (request.method === 'GET') return reply({ list: this.list() });
    if (request.method === 'PATCH' || request.method === 'DELETE') {
      const b = await readBody(request);
      if (!Number.isInteger(b?.id)) return reply({ error: 'invalid' }, 400);
      if (request.method === 'DELETE') this.remove(b.id); else this.mark(b.id, !!b.done);
      return reply({ ok: true });
    }
    return reply({ error: 'method' }, 405);
  }

  add(m, sender) {
    const now = Date.now(), mine = (this.recent.get(sender) || []).filter(t => now - t < HOUR);
    if (mine.length >= PER_SENDER) return 'slow';
    const count = (q, ...a) => this.sql.exec(q, ...a).one().n;
    if (count('SELECT count(*) AS n FROM messages WHERE at > ?', now - DAY) >= PER_DAY || count('SELECT count(*) AS n FROM messages') >= KEEP) return 'full';
    this.sql.exec('INSERT INTO messages (at, kind, text, lang, device) VALUES (?, ?, ?, ?, ?)', now, m.kind, m.text, m.lang, m.device);
    if (this.recent.size > 2000) this.recent.clear();
    this.recent.set(sender, [...mine, now]);
    return 'ok';
  }
  list() { return this.sql.exec('SELECT id, at, kind, text, lang, device, done FROM messages ORDER BY at DESC, id DESC LIMIT 1000').toArray(); }
  mark(id, done) { this.sql.exec('UPDATE messages SET done = ? WHERE id = ?', done ? 1 : 0, id); }
  remove(id) { this.sql.exec('DELETE FROM messages WHERE id = ?', id); }
}
