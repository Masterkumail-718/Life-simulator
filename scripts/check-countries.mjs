import { countries, NAME_POOL_IDS, schoolTemplateCounts, countryTotalPopulation } from '../src/data/countries.ts';
import { schoolTemplates, stageForAge, templateIds } from '../src/data/schoolTemplates.ts';
import { namePools } from '../src/data/names/pools.ts';
import { festivalMonths } from '../src/data/festivalCalendar.ts';

const errors = [];
const required = ['id', 'name', 'approx', 'region', 'populationMillions', 'currency', 'wageIndex', 'medianIncomeUSD', 'costOfLivingIndex', 'taxProfile', 'taxBrackets', 'healthcare', 'lifeExpectancy', 'fertilityRate', 'urbanShare', 'inflationBase', 'economyVolatility', 'wealthDistribution', 'schoolTemplate', 'languages', 'namePool', 'festivals', 'norms', 'legal', 'visaTier'];
const ids = new Set();
const bands = ['poor', 'lower_middle', 'middle', 'upper_middle', 'rich'];
for (const country of countries) {
  for (const field of required) if (!(field in country)) errors.push(`${country.id}: missing ${field}`);
  for (const field of ['code', 'symbol', 'name', 'perUSD']) if (!(field in (country.currency ?? {}))) errors.push(`${country.id}: missing currency.${field}`);
  for (const field of ['movingOut', 'marriageNorm', 'datingOpenness', 'householdStyle']) if (!(field in (country.norms ?? {}))) errors.push(`${country.id}: missing norms.${field}`);
  for (const field of ['workAge', 'drivingAge', 'marriageAgeMin', 'drinkingAge', 'votingAge', 'retirementAgeTypical', 'pensionLevel']) if (!(field in (country.legal ?? {}))) errors.push(`${country.id}: missing legal.${field}`);
  if (ids.has(country.id)) errors.push(`${country.id}: duplicate id`);
  ids.add(country.id);
  if (!Number.isFinite(country.populationMillions) || country.populationMillions <= 0) errors.push(`${country.id}: invalid population`);
  if (!templateIds.includes(country.schoolTemplate)) errors.push(`${country.id}: missing template ${country.schoolTemplate}`);
  if (!NAME_POOL_IDS.includes(country.namePool)) errors.push(`${country.id}: missing name pool ${country.namePool}`);
  const probabilities = bands.map((band) => country.wealthDistribution?.[band]);
  if (probabilities.some((chance) => !Number.isFinite(chance) || chance < 0 || chance > 1)
    || Math.abs(probabilities.reduce((sum, chance) => sum + chance, 0) - 1) > .001) errors.push(`${country.id}: invalid wealth probabilities`);
  if (!Array.isArray(country.taxBrackets) || country.taxBrackets.length < 3 || country.taxBrackets.length > 5) errors.push(`${country.id}: expected 3–5 tax brackets`);
  if (country.taxBrackets?.some((bracket) => !bracket || !('upTo' in bracket) || !Number.isFinite(bracket.rate) || bracket.rate < 0 || bracket.rate > 1)) errors.push(`${country.id}: invalid tax bracket`);
  if (!Array.isArray(country.languages) || !country.languages.length || country.languages.some((language) => !language.id || !Number.isFinite(language.share) || language.share < 0 || !['mother','official','common_second'].includes(language.role))) errors.push(`${country.id}: invalid languages`);
  if (!Array.isArray(country.festivals) || country.festivals.length > 4 || country.festivals.some((id) => !Object.hasOwn(festivalMonths, id))
    || new Set(country.festivals).size !== country.festivals.length) errors.push(`${country.id}: invalid festival list`);
  if (country.wageIndex < 1 || country.wageIndex > 10 || country.costOfLivingIndex < .3 || country.costOfLivingIndex > 2) errors.push(`${country.id}: invalid wage or cost of living band`);
}
if (countries.length < 196) errors.push(`coverage: expected at least 196 countries, found ${countries.length}`);
for (const id of NAME_POOL_IDS) if (!namePools[id]) errors.push(`missing name pool data: ${id}`);
for (const id of ['PS', 'TW', 'XK']) if (!ids.has(id)) errors.push(`coverage: missing ${id}`);
if (templateIds.length !== 8) errors.push(`Expected eight school templates, found ${templateIds.length}`);
for (const [id, template] of Object.entries(schoolTemplates)) {
  for (let age = 3; age <= 22; age++) {
    const stage = stageForAge(id, age);
    if (!stage || !stage.gradeLabels[age - stage.startAge]) errors.push(`${id}: no grade label at age ${age}`);
    if (template.stages.filter((item) => item.startAge <= age && item.endAge >= age).length > 1) errors.push(`${id}: overlapping stages at age ${age}`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${countries.length} countries; total population weight: ${countryTotalPopulation().toFixed(1)} million.`);
  console.log('Top 10 by population:');
  for (const country of [...countries].sort((a, b) => b.populationMillions - a.populationMillions).slice(0, 10)) console.log(`  ${country.name}: ${country.populationMillions}m`);
  console.log('Template-to-country counts:');
  for (const [id, count] of Object.entries(schoolTemplateCounts())) console.log(`  ${id}: ${count}`);
}
