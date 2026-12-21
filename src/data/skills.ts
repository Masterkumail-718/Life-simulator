export const skills = [
  'technology', 'engineering', 'science', 'medicine', 'business', 'finance', 'law', 'creative', 'education', 'trades',
  'agriculture_food', 'transport', 'sports', 'performance', 'public_service', 'leadership', 'languages', 'cooking', 'music',
  'art', 'writing', 'coding', 'gaming', 'fitness_sport',
] as const;
export type SkillId = typeof skills[number];
export type SkillState = Record<SkillId, number>;
export const skillLabels: Record<SkillId, string> = Object.fromEntries(skills.map((id) => [id, id.split('_').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')])) as Record<SkillId, string>;
export const freshSkills = (): SkillState => Object.fromEntries(skills.map((id) => [id, 0])) as SkillState;

const activitySkills: Record<string, SkillId> = {
  hobby: 'creative', nature: 'science', blocks: 'engineering', stuffed: 'performance', car: 'engineering',
  rattle: 'music', book: 'writing', peekaboo: 'performance', crayons: 'art', window: 'science', crawl: 'fitness_sport',
  garden: 'agriculture_food', walk: 'fitness_sport', taste: 'cooking', nap: 'fitness_sport', quiet: 'creative',
  daydream: 'creative', words: 'languages', songs: 'music',
};
const socialSkills: Record<string, SkillId> = { play: 'performance', invite: 'leadership', friendHomework: 'education', teacherAsk: 'education', nice: 'public_service', share: 'leadership', secret: 'writing' };
export const skillForActivity = (id: string) => activitySkills[id];
export const skillForSocial = (id: string) => socialSkills[id];
export function skillGain(current: number, amount: number) {
  const diminishing = 1 - Math.max(0, Math.min(100, current)) / 120;
  return Math.max(0, Math.min(100, current + Math.max(0, amount) * diminishing));
}
