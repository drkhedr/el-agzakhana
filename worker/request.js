// Checks on what a browser sends, shared by the leaderboard and the feedback form

// SHA-256 of the key in the developer's private page link (/inbox/). The key itself is random and is never stored here. README says how to change it.
const INBOX_KEY_SHA256 = '49e044b946863718b9cd3da833b2f80521d7c50274a29824a5372d8a8a73f10e';

const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
export const isOwner = async request => (await sha256((request.headers.get('Authorization') || '').replace(/^Bearer /, ''))) === INBOX_KEY_SHA256;

// The JSON body, or null when it is too big, not JSON or not an object
export async function readBody(request, max) {
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return null;
  // Counted while reading, because Content-Length can be missing or wrong
  const parts = []; let size = 0;
  for await (const chunk of request.body || []) { size += chunk.byteLength; if (size > max) return null; parts.push(chunk); }
  try { const b = JSON.parse(await new Blob(parts).text()); return b && typeof b === 'object' && !Array.isArray(b) ? b : null; } catch { return null; }
}

// Another website cannot send from a visitor's browser
export const sameSite = request => { const o = request.headers.get('Origin'); return !o || o === new URL(request.url).origin; };

// Plain text: no control characters, and none of the invisible ones that hide text or change its direction. Line breaks stay
export const cleanText = s => typeof s === 'string' ? s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\ufffb]/g, '').replace(/\p{Cs}/gu, '').replace(/\n{4,}/g, '\n\n\n').normalize('NFC').trim() : '';
