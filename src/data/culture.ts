import { countries } from './countries';
import type { CountryRegion } from './countries';
import { festivalFallsIn, festivalMonths, type FestivalId } from './festivalCalendar';
export { festivalMonths } from './festivalCalendar';

const sharedFoods = `flatbread,steamed rice,beans,lentil soup,roasted vegetables,noodles,dumplings,grilled fish,slow-cooked stew,corn bread,fresh fruit,yogurt,porridge,eggs,roasted potatoes,spiced rice,vegetable curry,chicken soup,tomato salad,baked bread,sweet pastries,dates,fruit salad,cheese,toasted sandwiches,vegetable soup,pancakes,chickpeas,herb omelette,stuffed vegetables`.split(',');
const regionalFoods: Record<CountryRegion, string> = {
  north_america: `cornbread,chili,clam chowder,grits,barbecue salmon,apple pie,poutine,maple oatmeal,apple cobbler,blueberry muffins,smoked brisket,roast turkey,bannock,crab cakes,macaroni and cheese`,
  latin_america: `arepas,tamales,empanadas,ceviche,mole,pupusas,feijoada,tacos,enchiladas,plantain,cassava,pozole,humitas,ajiaco,pan de bono`,
  western_europe: `scones,fish and chips,ratatouille,paella,risotto,fondue,potato pancakes,shepherd's pie,waffles,crêpes,goulash,bratwurst,roast lamb,cheese tart,apple strudel`,
  eastern_europe: `borscht,pierogi,goulash,cabbage rolls,blini,beet soup,rye bread,varenyky,čevapi,stuffed peppers,buckwheat porridge,plum dumplings,halušky,solyanka,poppy seed roll`,
  north_africa_middle_east: `couscous,tagine,falafel,shakshuka,kibbeh,mujadara,fattoush,hummus,pita,harira,ful medames,maqluba,manakish,baklava,stuffed vine leaves`,
  sub_saharan_africa: `jollof rice,fufu,injera,ugali,suya,maafe,doro wat,sadza,bobotie,akara,banku,waakye,nyama choma,matoke,groundnut stew`,
  south_asia: `biryani,dal,roti,dosa,idli,samosa,chana masala,khichdi,paratha,kheer,appam,pongal,saag,dhokla,fish curry`,
  east_asia: `congee,sushi,ramen,bibimbap,kimchi,bao,soba,miso soup,rice cakes,hot pot,onigiri,mandu,scallion pancakes,egg tarts,soy-braised tofu`,
  southeast_asia: `pho,nasi goreng,laksa,satay,pad thai,adobo,kaya toast,amok curry,lumpia,soto ayam,green papaya salad,banh mi,fish curry,sticky rice,mango rice`,
  central_asia: `plov,laghman,manti,samsa,shashlik,beshbarmak,qurut,kurt flatbread,baursak,naryn,shorpo,chak-chak,boorsok,ashlyan-fu,herbed rice`,
  oceania: `meat pie,pavlova,damper,hāngi,coconut bread,taro pudding,fish stew,lamington,anzac biscuits,hangi vegetables,hokey pokey,lemon slice,whitebait fritters,roast lamb,seafood chowder`,
  caribbean_pacific: `jerk chicken,roti,callaloo,ackee and saltfish,pelau,coconut rice,taro poi,green banana porridge,pepperpot,conch fritters,guava duff,palau fruit pudding,fish in coconut milk,plantain fritters,pineapple cake`,
};

export const foodCulture: Record<CountryRegion, string[]> = Object.fromEntries(Object.entries(regionalFoods).map(([region, local]) => {
  const foods = [...new Set([...local.split(','), ...sharedFoods])];
  return [region, foods.slice(0, Math.max(30, foods.length))];
})) as Record<CountryRegion, string[]>;

const festivalNames: Record<FestivalId, string> = {
  new_year: 'New Year', lunar_new_year: 'Lunar New Year', carnival: 'Carnival', nowruz: 'Nowruz', eid: 'Eid al-Fitr', diwali: 'Diwali', winter_lights: 'Christmas',
};

const festivalScenes = [
  ['The lights and familiar voices around {festival} made the room feel safe.',
    'You listened to greetings for {festival} from the warmth of someone’s arms.',
    'For {festival}, footsteps and familiar voices drifted in from the hall.',
    'You watched a small patch of light while people gathered for {festival}.',
    'During {festival} you reached for a loose thread on someone’s best sleeve.',
    'The sounds of {festival} came and went as you drifted in and out of sleep.'],
  ['You noticed the smell of {food} and relatives gathering for {festival}.',
    'On {festival}, you helped make room for another dish on the table.',
    'You stayed near the doorway to see who would arrive next for {festival}.',
    'Someone sent you to fetch another chair as {festival} drew everyone together.',
    'You carried two cups with great care while everyone got ready for {festival}.',
    'A visitor remembered which piece of {food} you liked and set it aside for {festival}.',
    'For {festival}, you found the folded cloth that only came out on special days.',
    'While getting ready for {festival}, you noticed how different the house sounded with everyone home.',
    'You went to look for more napkins and heard laughter from the {festival} table.',
    'After the last guest left, you found a little scrap of ribbon left over from {festival}.',
    'You straightened the shoes by the door before the next visitors arrived for {festival}.',
    'Someone at {festival} told you what they remembered about celebrations when they were small.'],
  ['You helped with a small part of {festival}, then found time to sit and watch.',
    'You learned which parts of {festival} the younger children looked forward to.',
    'You handed round plates of {food} while people found their seats for {festival}.',
    'A familiar greeting at {festival} sounded a little different in {language}.',
    'During {festival}, you noticed a friend helping with the same small chores you had at home.',
    'A neighbour stopped to talk about how their family marks {festival}.',
    'You kept a place for someone who was coming late to the {festival} gathering.'],
  ['A meal, decorations, and stories gave {festival} its own rhythm this year.',
    'Walking home after {festival}, you still carried the smell of {food} on your clothes.',
    'You talked about earlier celebrations while clearing the table after {festival}.',
    'You found yourself passing on a small tradition from {festival} to someone younger.',
    'A message arrived from a friend away from home during {festival}. You took some time to reply.',
    'When you heard the first greetings for {festival}, you could already picture where everyone would sit.'],
] as const;

export const festivalEvents = (Object.keys(festivalNames) as FestivalId[]).map((id) => ({
  id: `festival_${id}`, festivalId: id, festivalMonth: festivalMonths[id], minAge: 0, maxAge: 18,
  title: festivalNames[id], tone: 'warm' as const,
  text: `You spent part of ${festivalNames[id]} close to the people around you.`,
  ageVariants: festivalScenes.map((band) => band.map((line) => line.replace('{festival}', festivalNames[id]))),
}));

const cityByCountry: Record<string, string> = {
  US: 'Chicago', CA: 'Toronto', MX: 'Mexico City', BR: 'São Paulo', IN: 'Delhi', PK: 'Lahore',
  CN: 'Shanghai', JP: 'Osaka', NG: 'Lagos', GB: 'London', FR: 'Lyon', AU: 'Sydney',
  ZA: 'Cape Town', EG: 'Cairo', AR: 'Buenos Aires', KE: 'Nairobi', RU: 'Moscow',
};

export function foodForCountry(countryId: string, roll: number) {
  const country = countries.find((item) => item.id === countryId);
  const foods = foodCulture[country?.region ?? 'north_america'];
  return foods[Math.floor(Math.max(0, Math.min(.999999, roll)) * foods.length)];
}
export function festivalName(id: string) { return festivalNames[id as FestivalId] ?? id; }
const languageLabels = new Intl.DisplayNames(['en'], { type: 'language' });
export function languageName(id: string) {
  try { return languageLabels.of(id) ?? id; } catch { return id; }
}
export function festivalsForCountry(countryId: string) { return countries.find((country) => country.id === countryId)?.festivals ?? ['new_year']; }
export function festivalEventForMonth(countryId: string, month: number, year?: number) {
  return festivalEventsForMonth(countryId, month, year)[0];
}
export function festivalEventsForMonth(countryId: string, month: number, year?: number) {
  const festivals = festivalsForCountry(countryId);
  return festivalEvents.filter((event) => festivals.includes(event.festivalId) && festivalFallsIn(event.festivalId, month, year));
}
export function cityForCountry(countryId: string) { return cityByCountry[countryId] ?? 'a familiar town'; }
