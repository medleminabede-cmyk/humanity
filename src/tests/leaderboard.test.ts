import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTopScores, readConfig, submitScore, validateNickname } from '../services/leaderboardService';

const config = { url: 'https://demo.supabase.co', key: 'sb_publishable_demo' };
const serviceRole = `x.${btoa(JSON.stringify({ role: 'service_role' }))}.y`;

afterEach(() => vi.unstubAllGlobals());

describe('leaderboard service', () => {
  it('validates nicknames', () => {
    expect(validateNickname('  Amina_01 ')).toBe('Amina_01');
    for (const bad of ['a', 'x'.repeat(21), '<script>', '']) expect(validateNickname(bad)).toBeNull();
  });

  it('is disabled without configuration and refuses secret keys', () => {
    expect(readConfig(undefined, undefined)).toBeNull();
    expect(readConfig('http://demo.supabase.co', 'sb_publishable_demo')).toBeNull();
    expect(readConfig(config.url, 'sb_secret_abc')).toBeNull();
    expect(readConfig(config.url, serviceRole)).toBeNull();
    expect(readConfig(`${config.url}/`, config.key)).toEqual(config);
  });

  it('keeps only well formed scores', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(JSON.stringify([{ nickname: 'Sam', score: 5 }, { nickname: 3 }, null])),
    ));
    expect(await getTopScores(config)).toEqual([{ nickname: 'Sam', score: 5 }]);
  });

  it('posts a score and reports failures', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);
    await submitScore(config, { nickname: 'Sam', score: 5 });
    expect(fetchMock.mock.calls[0]![1].headers.Authorization).toBeUndefined();
    await expect(submitScore(config, { nickname: '<b>', score: 5 })).rejects.toThrow('Invalid nickname');
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
    await expect(getTopScores(config)).rejects.toThrow('500');
  });
});
