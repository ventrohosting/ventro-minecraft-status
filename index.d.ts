export interface MinecraftStatus {
  ok: true; online: boolean; address: string; port: number; srv: boolean; checkedAt: string; cached: boolean;
  latencyMs: number | null; version: string | null; players: number | null; max: number | null;
  motdText: string | null; motd: unknown; favicon: string | null;
}
export interface Options { baseUrl?: string; timeoutMs?: number; fetch?: typeof fetch }
export class StatusError extends Error { reason: string; status: number }
export function status(address: string, options?: Options): Promise<MinecraftStatus>;
export function badgeUrl(address: string, baseUrl?: string): string;
