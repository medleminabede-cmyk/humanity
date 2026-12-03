import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  getTopScores, submitScore, validateNickname, type ScoreEntry, type SupabaseConfig,
} from '../../services/leaderboardService';

type SaveState = 'idle' | 'saving' | 'saved';

export function Leaderboard({ config, score }: { config: SupabaseConfig; score: number }) {
  const [entries, setEntries] = useState<ScoreEntry[] | null>(null);
  const [nickname, setNickname] = useState('');
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [error, setError] = useState('');

  const load = useCallback(() => {
    getTopScores(config)
      .then(setEntries)
      .catch(() => {
        setEntries([]);
        setError('The leaderboard is unavailable right now.');
      });
  }, [config]);

  useEffect(load, [load]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!validateNickname(nickname)) {
      setError('Use 2 to 20 letters, numbers, spaces, - or _.');
      return;
    }
    setError('');
    setSaveState('saving');
    try {
      await submitScore(config, { nickname, score });
      setSaveState('saved');
      load();
    } catch {
      setSaveState('idle');
      setError('Your score could not be saved. Please try again.');
    }
  };

  return (
    <section className="panel" aria-labelledby="leaderboard-title">
      <h2 id="leaderboard-title">Leaderboard</h2>
      {saveState === 'saved' ? <p role="status">Score saved.</p> : (
        <form onSubmit={save} noValidate>
          <label className="field">
            Public nickname (do not use your real name)
            <input value={nickname} maxLength={20} autoComplete="off" onChange={(event) => setNickname(event.target.value)} />
          </label>
          <div className="actions">
            <button type="submit" className="btn" disabled={saveState === 'saving'}>
              {saveState === 'saving' ? 'Saving…' : 'Publish my score'}
            </button>
          </div>
        </form>
      )}
      {error && <p role="alert">{error}</p>}
      {entries === null ? <p role="status">Loading scores…</p> : (
        <ol>
          {entries.map((entry, index) => (
            // Nicknames are not unique and the list is replaced as a whole.
            <li key={`${index}-${entry.nickname}`}>{`${entry.nickname}: ${entry.score}`}</li>
          ))}
        </ol>
      )}
    </section>
  );
}
