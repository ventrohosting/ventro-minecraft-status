const test = require('node:test'); const assert = require('node:assert');
const { status, badgeUrl, StatusError } = require('./index.js');
const fake = (body, code = 200) => async (url) => ({ status: code, json: async () => body, url });
test('returns the body on success and sends the address', async () => {
  let seen; const f = async (u) => { seen = u; return { status: 200, json: async () => ({ ok: true, online: true, players: 3, max: 20 }) }; };
  const r = await status('play.example.com:25566', { fetch: f });
  assert.strictEqual(r.players, 3);
  assert.match(seen, /api\/tools\/minecraft-status\?adresse=play\.example\.com%3A25566$/);
});
test('API error becomes StatusError with reason', async () => {
  await assert.rejects(status('x', { fetch: fake({ ok: false, reason: 'rate', message: 'Zu viele' }, 429) }), (e) => e instanceof StatusError && e.reason === 'rate' && e.status === 429);
});
test('network error', async () => {
  await assert.rejects(status('x', { fetch: async () => { throw new Error('boom'); } }), (e) => e.reason === 'network');
});
test('badge url', () => { assert.strictEqual(badgeUrl('mc.example.com'), 'https://ventrohosting.com/badge/mc.example.com.svg'); });
test('live API (skipped offline)', { skip: process.env.OFFLINE === '1' }, async () => {
  const r = await status('mc.hypixel.net');
  assert.strictEqual(typeof r.online, 'boolean');
});
