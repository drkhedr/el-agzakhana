// Talks to the leaderboard server (worker/) on the game's own website. A copy of the game shown inside claude.ai has no such server.
export const SITE = 'https://el-agzakhana.drkhedr.workers.dev/';
export const ONLINE = !window.claude && /^https?:$/.test(location.protocol);

async function call(method, path, { player, body } = {}) {
  const r = await fetch(`/api/${path}`, { method, headers: { ...(player && { 'X-Player': player }), ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout?.(10000) });
  const d = await r.json(); if (!r.ok) throw new Error(d.error); return d;
}
export const ticket = async () => (await call('POST', 'shift')).ticket;
export const board = (lv, player) => call('GET', `board?lv=${lv}`, { player });
export const postShift = body => call('POST', 'score', { body });
export const leaveBoard = player => call('DELETE', 'me', { player });
