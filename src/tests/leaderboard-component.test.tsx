// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Leaderboard } from '../components/Quiz/Leaderboard';

const config = { url: 'https://demo.supabase.co', key: 'sb_publishable_demo' };

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('Leaderboard', () => {
  it('lists scores, validates the nickname and publishes', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async () =>
      new Response(JSON.stringify([{ nickname: 'Sam', score: 5 }]))));
    render(<Leaderboard config={config} score={6} />);
    expect(await screen.findByText('Sam: 5')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Publish my score' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Amina' } });
    fireEvent.click(screen.getByRole('button', { name: 'Publish my score' }));
    expect(await screen.findByText('Score saved.')).toBeTruthy();
  });

  it('shows an error when the service is down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    render(<Leaderboard config={config} score={1} />);
    expect(await screen.findByRole('alert')).toBeTruthy();
  });
});
