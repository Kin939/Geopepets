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
  const sameRegion = allCountries.filter(
    (c) => c.cca3 !== target.cca3 && c.region === target.region
  );
  const otherRegion = allCountries.filter(
    (c) => c.cca3 !== target.cca3 && c.region !== target.region
  );

  const distractors: Country[] = [];
  for (const candidate of shuffle(sameRegion)) {
    if (distractors.length >= Math.min(2, count - 1)) break;
    distractors.push(candidate);
  }
  for (const candidate of shuffle([...otherRegion, ...sameRegion])) {
    if (distractors.length >= count - 1) break;
    if (!distractors.some((d) => d.cca3 === candidate.cca3)) {
      distractors.push(candidate);
    }
  }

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
