import { useCallback, useState } from 'react';
import type { Stats } from '../types';

const STORAGE_KEY = 'geopepets-stats-v1';

const DEFAULT_STATS: Stats = {
  bestScore: 0,
  bestTotal: 0,
  gamesPlayed: 0,
};

function loadStats(): Stats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<Stats>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestTotal: typeof parsed.bestTotal === 'number' ? parsed.bestTotal : 0,
      gamesPlayed: typeof parsed.gamesPlayed === 'number' ? parsed.gamesPlayed : 0,
    };
  } catch {
    return DEFAULT_STATS;
  }
}

export function useStats() {
  const [stats, setStats] = useState<Stats>(loadStats);

  const recordGame = useCallback((score: number, total: number) => {
    setStats((prev) => {
      const prevPct = prev.bestTotal > 0 ? prev.bestScore / prev.bestTotal : -1;
      const newPct = total > 0 ? score / total : 0;
      const isBetter = newPct > prevPct || (newPct === prevPct && total > prev.bestTotal);
      const next: Stats = {
        bestScore: isBetter ? score : prev.bestScore,
        bestTotal: isBetter ? total : prev.bestTotal,
        gamesPlayed: prev.gamesPlayed + 1,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return { stats, recordGame };
}
