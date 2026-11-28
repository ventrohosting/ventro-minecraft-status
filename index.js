'use strict';
/*! ventro-minecraft-status, MIT. Client for the free Minecraft server status API of VentroHosting (https://ventrohosting.com/tools/minecraft-server-status) */

const BASE = 'https://ventrohosting.com';

class StatusError extends Error {
  constructor(message, reason, status) { super(message); this.name = 'StatusError'; this.reason = reason; this.status = status; }
}

/**
 * Asks the API for the status of a Java Edition server.
 * @param {string} address "play.example.com" or "play.example.com:25566" (SRV records are resolved)
 * @param {{baseUrl?: string, timeoutMs?: number, fetch?: typeof fetch}} [options]
 * @returns {Promise<{online:boolean,address:string,port:number,latencyMs:number|null,version:string|null,players:number|null,max:number|null,motdText:string|null,motd:any,favicon:string|null,checkedAt:string,cached:boolean}>}
 * @throws {StatusError} invalid address, rate limit (reason "rate"), blocked or unreachable API
 */
async function status(address, options = {}) {
  const f = options.fetch || globalThis.fetch;
  if (typeof f !== 'function') throw new Error('fetch is not available (Node.js 18 or newer needed)');
  const url = (options.baseUrl || BASE).replace(/\/$/, '') + '/api/tools/minecraft-status?adresse=' + encodeURIComponent(String(address));
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), options.timeoutMs || 10000);
  let res, body;
  try {
    res = await f(url, { headers: { Accept: 'application/json', 'User-Agent': 'ventro-minecraft-status-node/1.0' }, signal: ctl.signal });
    body = await res.json();
  } catch (e) {
    throw new StatusError('Status API not reachable: ' + (e && e.message), 'network', 0);
  } finally {
    clearTimeout(timer);
  }
  if (!body || body.ok !== true) {
    throw new StatusError((body && body.message) || 'Status API error', (body && body.reason) || 'error', res.status);
  }
  return body;
}

/** URL of the SVG status badge for an address (embed it in a README or a forum signature). */
function badgeUrl(address, baseUrl) {
  return (baseUrl || BASE).replace(/\/$/, '') + '/badge/' + encodeURIComponent(String(address)) + '.svg';
}

module.exports = { status, badgeUrl, StatusError };
