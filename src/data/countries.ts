import rawCountries from 'world-countries';
import type { Country } from '../types';
import { CAPITALS_RU } from './capitalsRu';
import { CAPITAL_COORDS } from './capitalsCoords';

/** Special territories included alongside the 193 UN members (196 total). */
const INCLUDED_NON_INDEPENDENT = new Set(['VAT', 'PSE', 'TWN']);

export const COUNTRIES: Country[] = rawCountries
  .filter((c) => c.independent === true || INCLUDED_NON_INDEPENDENT.has(c.cca3))
  .map((c) => {
    const capEntry = CAPITALS_RU[c.cca3];
    const capitalEn = c.capital?.[0] ?? '';
    const nameRu = c.translations?.rus?.common ?? c.name.common;
    const ccn3 = String(c.ccn3 ?? '').padStart(3, '0');
    return {
      cca3: c.cca3,
      ccn3,
      nameRu,
      nameEn: c.name.common,
      capitalRu: capEntry?.name ?? capitalEn,
      capitalEn,
      capitalNote: capEntry?.note,
      region: c.region || 'Other',
      flag: c.flag || '',
      latlng: [c.latlng?.[0] ?? 0, c.latlng?.[1] ?? 0] as [number, number],
      capitalCoords:
        CAPITAL_COORDS[c.cca3] ?? ([c.latlng?.[0] ?? 0, c.latlng?.[1] ?? 0] as [number, number]),
    };
  })
  .sort((a, b) => a.nameRu.localeCompare(b.nameRu, 'ru'));

export const COUNTRY_BY_CCA3 = new Map<string, Country>(
  COUNTRIES.map((c) => [c.cca3, c])
);

export const COUNTRY_BY_CCN3 = new Map<string, Country>(
  COUNTRIES.filter((c) => c.ccn3 && c.ccn3 !== '000').map((c) => [c.ccn3, c])
);

/** Fallback lookup by world-atlas feature name when ccn3 id is missing. */
export const COUNTRY_BY_NAME_EN = new Map<string, Country>(
  COUNTRIES.map((c) => [c.nameEn.toLowerCase(), c])
);
