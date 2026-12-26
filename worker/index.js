// The site's only server code. It answers /api/; everything else is a static file from public/.
import { reply } from './reply.js';
export { Feedback } from './feedback.js';
export { Leaderboard } from './leaderboard.js';

// Path to the storage binding that answers it (see wrangler.jsonc)
const ROUTES = { '/api/feedback': 'FEEDBACK', '/api/board': 'LEADERBOARD', '/api/shift': 'LEADERBOARD', '/api/score': 'LEADERBOARD', '/api/me': 'LEADERBOARD', '/api/names': 'LEADERBOARD' };

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url); if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const store = Object.hasOwn(ROUTES, pathname) && env[ROUTES[pathname]]; if (!store) return reply({ error: 'unknown' }, 404);
    // If the storage is down or over its daily limit, only this feature stops. The game goes on.
    try { return await store.get(store.idFromName('main')).fetch(req); } catch (e) { console.error(e); return reply({ error: 'down' }, 503); }
  },
};
