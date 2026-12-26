// The shared leaderboard: one small database (a SQLite Durable Object) behind /api/board, /api/shift, /api/score and /api/me.
// /api/names is only for the developer's private page, where names are removed and blocked
import { DurableObject } from 'cloudflare:workers';
import { LEVELS, shiftValue } from '../public/play/sales.js';
import { nameOk, hasWord, wordKey } from '../public/play/names.js';
import { reply } from './reply.js';
import { isOwner, readBody, sameSite } from './request.js';

const KEEP_ROWS = 200, SHOW = 20, DAY = 864e5, SECONDS_PER_SALE = 8, MAX_BODY = 65536, MAX_BLOCKED = 500;
const isPlayer = p => typeof p === 'string' && /^[0-9a-f-]{36}$/.test(p);

export class Leaderboard extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.rows = {}; this.hits = new Map(); this.minute = 0;
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS score (player TEXT, lv TEXT, v INTEGER, name TEXT, at INTEGER, PRIMARY KEY (player, lv)) WITHOUT ROWID;
        CREATE TABLE IF NOT EXISTS used (ticket TEXT PRIMARY KEY, player TEXT, at INTEGER) WITHOUT ROWID;
        CREATE TABLE IF NOT EXISTS blocked (kind TEXT, value TEXT, label TEXT, at INTEGER, PRIMARY KEY (kind, value)) WITHOUT ROWID;`);
      let raw = await ctx.storage.get('key'); if (!raw) { raw = crypto.getRandomValues(new Uint8Array(32)); await ctx.storage.put('key', raw); }
      this.key = await crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
    });
  }

  // Counted in memory only, and generous, because many phones can share one address
  busy(ip) { const m = Math.floor(Date.now() / 6e4); if (m !== this.minute) { this.minute = m; this.hits.clear(); } const n = (this.hits.get(ip) || 0) + 1; this.hits.set(ip, n); return n > 120; }

  async fetch(req) {
    if (req.method !== 'GET' && !sameSite(req)) return reply({ error: 'origin' }, 403);
    const url = new URL(req.url), route = `${req.method} ${url.pathname}`;
    if (this.busy(req.headers.get('CF-Connecting-IP') || '')) return reply({ error: 'busy' }, 429);
    if (route === 'GET /api/board') { const lv = url.searchParams.get('lv'); return LEVELS.includes(lv) ? reply(this.board(lv, req.headers.get('X-Player'))) : reply({ error: 'level' }, 400); }
    if (route === 'POST /api/shift') return reply({ ticket: await this.ticket() });
    if (route === 'POST /api/score') return this.score(req);
    if (route === 'DELETE /api/me') {
      const p = req.headers.get('X-Player'); if (!isPlayer(p)) return reply({ error: 'player' }, 400);
      this.sql.exec('DELETE FROM score WHERE player = ?', p); this.rows = {}; return reply({ ok: true });
    }
    if (url.pathname === '/api/names') return await isOwner(req) ? this.names(req) : reply({ error: 'key' }, 401);
    return reply({ error: 'unknown' }, 404);
  }

  // What the developer blocked: whole words, exact names (kept with the player who used them) and players' browsers
  get blocks() { return this.blocked ||= this.sql.exec('SELECT kind, value, label, at FROM blocked ORDER BY at DESC').toArray(); }
  allowed(name) { return nameOk(name) && !this.blocks.some(b => b.kind === 'word' ? hasWord(name, b.value) : b.kind === 'name' && b.value === wordKey(name)); }

  async names(req) {
    if (req.method === 'GET') return reply(this.list());
    const b = req.method === 'POST' && await readBody(req, 2048); if (!b) return reply({ error: 'invalid' }, 400);
    const block = (kind, value, label) => this.sql.exec('INSERT OR IGNORE INTO blocked VALUES (?, ?, ?, ?)', kind, value, label, Date.now());
    if (b.action === 'delete' || b.action === 'block') {
      const row = isPlayer(b.player) && this.sql.exec('SELECT name FROM score WHERE player = ?', b.player).toArray()[0];
      if (b.action === 'block' && row) { block('player', b.player, row.name); if (wordKey(row.name)) block('name', wordKey(row.name), row.name); }
      if (row) this.sql.exec('DELETE FROM score WHERE player = ?', b.player);
    } else if (b.action === 'word') {
      const value = typeof b.word === 'string' ? wordKey(b.word) : ''; if (value.replace(/ /g, '').length < 2) return reply({ error: 'word' }, 400);
      if (this.blocks.length < MAX_BLOCKED) block('word', value, value);
    } else if (b.action === 'unblock' && ['word', 'name'].includes(b.kind) && typeof b.value === 'string') {
      const row = this.blocks.find(x => x.kind === b.kind && x.value === b.value);
      if (row) { this.sql.exec('DELETE FROM blocked WHERE kind = ? AND value = ?', b.kind, b.value); if (b.kind === 'name') for (const p of this.blocks) if (p.kind === 'player' && wordKey(p.label) === b.value) this.sql.exec("DELETE FROM blocked WHERE kind = 'player' AND value = ?", p.value); }
    } else return reply({ error: 'invalid' }, 400);
    this.rows = {}; this.blocked = null; return reply(this.list());
  }
  // Every player with a score, newest first. `hidden` marks a name that the filter keeps off the public list
  list() {
    const players = new Map();
    for (const r of this.sql.exec('SELECT player, lv, v, name, at FROM score ORDER BY at DESC')) { const p = players.get(r.player) || { player: r.player, name: r.name, at: r.at, hidden: !this.allowed(r.name), scores: [] }; p.scores.push([r.lv, r.v]); players.set(r.player, p); }
    return { players: [...players.values()], blocked: this.blocks.filter(b => b.kind !== 'player').map(({ kind, value, label }) => ({ kind, value, label })) };
  }

  // A signed start time. A shift can only be posted with one, once, and after as long as that many patients take
  async ticket() { const body = `${Date.now()}.${crypto.randomUUID()}`, sig = await crypto.subtle.sign('HMAC', this.key, new TextEncoder().encode(body)); return `${body}.${new Uint8Array(sig).toHex?.() ?? [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('')}`; }
  async started(ticket) {
    const m = typeof ticket === 'string' && /^(\d{13}\.[0-9a-f-]{36})\.([0-9a-f]{64})$/.exec(ticket); if (!m) return null;
    const ok = await crypto.subtle.verify('HMAC', this.key, Uint8Array.from(m[2].match(/../g), h => parseInt(h, 16)), new TextEncoder().encode(m[1])); return ok ? parseInt(m[1], 10) : null;
  }

  async score(req) {
    const d = await readBody(req, MAX_BODY); if (!d) return reply({ error: 'body' }, 400);
    if (!isPlayer(d.player)) return reply({ error: 'player' }, 400);
    if (typeof d.name !== 'string' || !this.allowed(d.name)) return reply({ error: 'name' }, 400);
    if (this.blocks.some(b => b.kind === 'player' && b.value === d.player)) return reply({ error: 'name' }, 400);
    const v = shiftValue(d.lv, d.sales), at = await this.started(d.ticket), now = Date.now();
    if (v === null || at === null || now - at > DAY || now - at < d.sales.length * SECONDS_PER_SALE * 1000) return reply({ error: 'shift' }, 400);
    const used = this.sql.exec('SELECT player FROM used WHERE ticket = ?', d.ticket).toArray()[0];
    // The same player sending the same shift again only means that the first answer was lost
    if (used && used.player !== d.player) return reply({ error: 'shift' }, 400);
    if (!used) this.ctx.storage.transactionSync(() => {
      this.sql.exec('DELETE FROM used WHERE at < ?', now - DAY); this.sql.exec('INSERT INTO used VALUES (?, ?, ?)', d.ticket, d.player, now);
      this.sql.exec('INSERT INTO score VALUES (?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET v = excluded.v, at = excluded.at WHERE excluded.v > v', d.player, d.lv, v, d.name, now);
      this.sql.exec('UPDATE score SET name = ? WHERE player = ? AND name <> ?', d.name, d.player, d.name);
      this.sql.exec('DELETE FROM score WHERE lv = ?1 AND player IN (SELECT player FROM score WHERE lv = ?1 ORDER BY v DESC, at LIMIT -1 OFFSET ?2)', d.lv, KEEP_ROWS); this.rows = {};
    });
    return reply({ posted: v, ...this.board(d.lv, d.player) });
  }

  // Each player's best shift, highest first. Names are checked again here, so a newly blocked one disappears
  board(lv, player) {
    const all = this.rows[lv] ||= this.sql.exec('SELECT player, name, v FROM score WHERE lv = ? ORDER BY v DESC, at', lv).toArray().filter(r => this.allowed(r.name)), i = all.findIndex(r => r.player === player);
    return { top: all.slice(0, SHOW).map((r, j) => ({ name: r.name, v: r.v, me: j === i })), mine: i < 0 ? null : { rank: i + 1, v: all[i].v } };
  }
}
