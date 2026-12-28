import type { Country, QuizQuestion } from '../types';

export const SESSION_LENGTH = 20;

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildOptions(target: Country, allCountries: Country[], count = 4): Country[] {
  const pool = shuffle(allCountries.filter((c) => c.cca3 !== target.cca3));
  const distractors: Country[] = pool.slice(0, count - 1);
  return shuffle([target, ...distractors]);
}

export function generateQuestions(
  pool: Country[],
  allCountries: Country[],
  limit = SESSION_LENGTH
): QuizQuestion[] {
  const selected = shuffle(pool).slice(0, Math.min(limit, pool.length));
  return selected.map((country) => ({
    country,
    options: buildOptions(country, allCountries, 4),
  }));
}
