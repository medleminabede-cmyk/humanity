/** Quiz leaderboard stored in Supabase, called through its REST API (no extra dependency). */
export interface ScoreEntry {
  nickname: string;
  score: number;
}

export interface SupabaseConfig {
  url: string;
  key: string;
}

const NICKNAME = /^[\p{L}\p{N} _-]{2,20}$/u;

/** Returns the trimmed nickname, or null when it is not acceptable. */
export function validateNickname(value: string): string | null {
  const nickname = value.trim();
  return NICKNAME.test(nickname) ? nickname : null;
}

/** A secret key must never reach the browser. */
export function isSecretKey(key: string): boolean {
  if (key.startsWith('sb_secret_')) return true;
  try {
    const payload = key.split('.')[1] ?? '';
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role';
  } catch {
    return false;
  }
}

/** Returns null (leaderboard disabled) when the configuration is missing or unsafe. */
export function readConfig(url: string | undefined, key: string | undefined): SupabaseConfig | null {
  if (!url || !key || !url.startsWith('https://') || isSecretKey(key)) return null;
  return { url: url.replace(/\/+$/, ''), key };
}

export const getConfig = (): SupabaseConfig | null =>
  readConfig(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

async function request(config: SupabaseConfig, query: string, init: RequestInit = {}): Promise<Response> {
  const headers: Record<string, string> = { apikey: config.key, 'Content-Type': 'application/json' };
  // Only legacy "anon" keys are JWTs; publishable keys go in `apikey` alone.
  if (!config.key.startsWith('sb_')) headers.Authorization = `Bearer ${config.key}`;
  const response = await fetch(`${config.url}/rest/v1/quiz_scores${query}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Leaderboard request failed (${response.status})`);
  return response;
}

const isEntry = (value: unknown): value is ScoreEntry => {
  const entry = value as ScoreEntry | null;
  return typeof entry?.nickname === 'string' && Number.isInteger(entry.score);
};

export async function getTopScores(config: SupabaseConfig): Promise<ScoreEntry[]> {
  const response = await request(config, '?select=nickname,score&order=score.desc,created_at.asc&limit=10');
  const data: unknown = await response.json();
  return Array.isArray(data) ? data.filter(isEntry) : [];
}

export async function submitScore(config: SupabaseConfig, entry: ScoreEntry): Promise<void> {
  const nickname = validateNickname(entry.nickname);
  if (!nickname) throw new Error('Invalid nickname');
  await request(config, '', { method: 'POST', body: JSON.stringify({ nickname, score: entry.score }) });
}
