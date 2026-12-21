import { chooseName, chooseSurname, namePools } from '../src/data/names/pools.ts';
const errors = [];
for (const [id, pool] of Object.entries(namePools)) {
  for (const key of ['male', 'female', 'neutral', 'surnames']) {
    const names = pool[key];
    if (!Array.isArray(names) || names.length < 80) errors.push(`${id}.${key}: needs at least 80 names`);
    if (names?.some((name) => typeof name !== 'string' || !name.trim())) errors.push(`${id}.${key}: empty or invalid name`);
    if (new Set(names ?? []).size !== (names ?? []).length) errors.push(`${id}.${key}: duplicate name`);
  }
  if (!['shared', 'patronymic', 'none'].includes(pool.surnameStyle)) errors.push(`${id}: invalid surnameStyle`);
  for (const [index, gender] of ['male', 'female', 'neutral'].entries()) {
    const generated = chooseName(id, gender, index / 4);
    if (!pool[gender].includes(generated)) errors.push(`${id}: failed to generate a ${gender} given name`);
  }
  const surname = chooseSurname(id, .25);
  if (pool.surnameStyle === 'none' ? surname !== '' : !pool.surnames.includes(surname)) errors.push(`${id}: failed surname generation`);
}
if (Object.keys(namePools).length < 14) errors.push(`expected at least 14 regional pools, found ${Object.keys(namePools).length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Validated ${Object.keys(namePools).length} regional name pools.`);
