# ventro-minecraft-status

Check a Minecraft Java Edition server from Node.js: online or offline, players, version, MOTD and latency. It uses the free status API of [VentroHosting](https://ventrohosting.com/tools/minecraft-server-status). No dependencies, needs Node.js 18+ (built-in `fetch`).

```js
const { status, badgeUrl } = require('ventro-minecraft-status');

const s = await status('play.example.com');   // SRV records are resolved, "host:port" works too
console.log(s.online, s.players + '/' + s.max, s.version, s.latencyMs + ' ms');
console.log(s.motdText);

badgeUrl('play.example.com');
// https://ventrohosting.com/badge/play.example.com.svg  (SVG badge for READMEs and forums)
```

ESM: `import { status } from 'ventro-minecraft-status'`. TypeScript types are included.

## Errors

`status()` rejects with a `StatusError` that has `reason` (`invalid`, `dns`, `port`, `blocked`, `rate`, `network`, …) and the HTTP `status`. The API limits requests per visitor, so cache the result (the API itself caches for a short time); do not poll more than once per minute.

## What is sent

Only the address you pass is sent to ventrohosting.com. Nothing is stored for tracking. See the [privacy policy](https://ventrohosting.com/datenschutz).

## More

Browser version with badge generator: [ventrohosting.com/tools/minecraft-server-status](https://ventrohosting.com/tools/minecraft-server-status) (German). MIT licence.

## About

[VentroHosting](https://ventrohosting.com) rents game servers (Minecraft, Valheim, Terraria and more) with a web control panel. The free tools behind this package are at [ventrohosting.com/tools](https://ventrohosting.com/tools).
