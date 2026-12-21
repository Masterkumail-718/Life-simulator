import { task05 } from '../config';
import { countries, type Country, type WealthBand } from '../data/countries';

export function chooseBirthCountry(value: number, mode: 'population' | 'uniform' = task05.birthWeightMode): Country {
  if (mode === 'uniform') return countries[Math.min(countries.length - 1, Math.floor(value * countries.length))];
  const total = countries.reduce((sum, country) => sum + country.populationMillions, 0);
  let target = Math.max(0, Math.min(.999999999, value)) * total;
  for (const country of countries) {
    target -= country.populationMillions;
    if (target < 0) return country;
  }
  return countries[countries.length - 1];
}

export function rollWealth(country: Country, value: number): WealthBand {
  const bands: WealthBand[] = ['poor', 'lower_middle', 'middle', 'upper_middle', 'rich'];
  let target = Math.max(0, Math.min(.999999999, value));
  for (const band of bands) {
    target -= country.wealthDistribution[band];
    if (target < 0) return band;
  }
  return bands[bands.length - 1];
}

export type LanguageFluency = { id: string; fluency: number; role: 'mother' | 'official' | 'common_second' };
export function generateLanguages(country: Country, random: () => number): LanguageFluency[] {
  const mother = country.languages.find((language) => language.role === 'mother') ?? country.languages[0] ?? { id: 'en', share: 1, role: 'mother' as const };
  const result: LanguageFluency[] = [{ id: mother.id, fluency: 100, role: 'mother' }];
  const others = country.languages.filter((language) => language.id !== mother.id);
  const count = Math.min(2, random() < .36 ? 0 : random() < .8 ? 1 : 2);
  for (let index = 0; index < count; index++) {
    const fallback = { id: index === 0 ? 'en' : 'es', share: 0, role: 'common_second' as const };
    const language = others[index] ?? fallback;
    if (result.some((entry) => entry.id === language.id)) continue;
    result.push({ id: language.id, fluency: Math.round(15 + random() * 65), role: language.role === 'mother' ? 'common_second' : language.role });
  }
  return result;
}
