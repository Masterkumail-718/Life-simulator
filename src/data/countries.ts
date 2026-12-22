
export type CountryRegion = 'north_america' | 'latin_america' | 'western_europe' | 'eastern_europe' | 'north_africa_middle_east' | 'sub_saharan_africa' | 'south_asia' | 'east_asia' | 'southeast_asia' | 'central_asia' | 'oceania' | 'caribbean_pacific';
export type WealthBand = 'poor' | 'lower_middle' | 'middle' | 'upper_middle' | 'rich';
export type Country = {
  id: string; name: string; approx: boolean; region: CountryRegion; populationMillions: number;
  currency: { code: string; symbol: string; name: string; perUSD: number };
  wageIndex: number; medianIncomeUSD: number; costOfLivingIndex: number;
  taxProfile: 'low' | 'medium' | 'high'; taxBrackets: { upTo: number | null; rate: number }[];
  healthcare: 'free' | 'mixed' | 'expensive'; lifeExpectancy: number; fertilityRate: number; urbanShare: number;
  inflationBase: number; economyVolatility: number; wealthDistribution: Record<WealthBand, number>;
  schoolTemplate: string; languages: { id: string; share: number; role: 'mother' | 'official' | 'common_second' }[];
  namePool: string; festivals: string[];
  norms: { movingOut: 'late' | 'mixed' | 'early'; marriageNorm: 'arranged_common' | 'mixed' | 'free_choice'; datingOpenness: 'conservative' | 'moderate' | 'open'; householdStyle: 'nuclear' | 'extended_common' | 'mixed' };
  legal: { workAge: number; drivingAge: number; marriageAgeMin: number; drinkingAge: number | null; votingAge: number; retirementAgeTypical: number; pensionLevel: 'none' | 'low' | 'medium' | 'high' };
  visaTier: number;
};

export const NAME_POOL_IDS = ['north_american', 'caribbean', 'latin_american', 'western_european', 'eastern_european', 'north_african', 'arabian', 'persian', 'west_african', 'east_african', 'southern_african', 'south_asian', 'central_asian', 'east_asian', 'southeast_asian', 'oceania', 'japanese', 'korean', 'chinese', 'pakistani', 'bengali'] as const;
const templateIds = ['us_style', 'british_style', 'continental_europe_style', 'south_asia_style', 'east_asia_style', 'middle_east_north_africa_style', 'sub_saharan_africa_style', 'latin_america_style'];

const codes = `AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CR CI HR CU CY CZ CD DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW PS TW XK`;
const ids = codes.split(/\s+/);
const names = new Intl.DisplayNames(['en'], { type: 'region' });
const commonNames: Record<string, string> = {
  BN: 'Brunei', CD: 'Democratic Republic of the Congo', CG: 'Republic of the Congo', CI: 'Côte d’Ivoire',
  CZ: 'Czechia', FM: 'Micronesia', IR: 'Iran', KP: 'North Korea', KR: 'South Korea', LA: 'Laos',
  MK: 'North Macedonia', MD: 'Moldova', MM: 'Myanmar', PS: 'Palestine', RU: 'Russia', SY: 'Syria',
  TW: 'Taiwan', TZ: 'Tanzania', US: 'United States', XK: 'Kosovo', VN: 'Vietnam', BO: 'Bolivia',
  TL: 'Timor-Leste',
};

const regions: Record<CountryRegion, string> = {
  north_america: 'US CA',
  latin_america: 'MX GT BZ SV HN NI CR PA CO VE GY SR EC PE BO PY CL AR UY BR',
  western_europe: 'GB IE FR DE NL BE LU CH AT LI MC AD MT IT ES PT GR CY FI SE NO DK IS SM',
  eastern_europe: 'AL BA BG BY HR CZ EE HU LV LT MD ME MK PL RO RU RS SK SI UA XK AM AZ GE',
  north_africa_middle_east: 'DZ EG LY MA SD TN EH PS IL JO LB SY IQ IR KW SA BH QA AE OM YE TR',
  sub_saharan_africa: 'AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ GQ ER SZ ET GA GM GH GN GW KE LS LR MG MW ML MR MU MZ NA NE NG RW ST SN SC SL SO ZA SS TG TZ UG ZM ZW',
  south_asia: 'AF BD BT IN MV NP PK LK',
  east_asia: 'CN JP KP KR MN TW',
  southeast_asia: 'BN KH ID LA MY MM PH SG TH TL VN',
  central_asia: 'KZ KG TJ TM UZ',
  oceania: 'AU NZ FJ KI MH FM NR PW PG WS SB TO TV VU',
  caribbean_pacific: 'AG BS BB BZ CU DM DO GD HT JM KN LC VC TT',
};
const inRegion = new Map<string, CountryRegion>();
for (const [region, list] of Object.entries(regions) as [CountryRegion, string][]) for (const code of list.split(' ')) inRegion.set(code, region);

const population = Object.fromEntries(`IN:1450 CN:1416 US:347 ID:283 PK:255 NG:238 BR:212 BD:175 RU:144 ET:135 MX:131 JP:123 EG:116 PH:115 CD:109 VN:101 IR:92 TR:88 DE:84 TH:72 GB:69 TZ:69 FR:66 ZA:64 IT:59 KE:56 MM:55 CO:53 KR:52 SD:51 UG:50 ES:48 DZ:47 IQ:46 AR:46 AF:43 YE:41 CA:41 PL:38 MA:38 UA:37 AO:37 UZ:37 MY:36 MZ:35 GH:35 PE:34 SA:34 MG:32 CI:32 NP:30 CM:29 VE:28 NE:27 AU:27 KP:26 SY:25 BF:24 ML:24 TW:23 LK:22 MW:22 KZ:20 CL:20 RO:19 ZM:19 GT:18 TD:18 EC:18 NL:18 SO:18 SN:18 KH:17 ZW:17 GN:15 RW:14 BJ:14 BO:12 TN:12 BI:14 HT:12 BE:12 CZ:11 GR:10 JO:11 AZ:10 SE:11 AE:11 PT:10 HN:11 HU:10 BY:9 TJ:10 IL:10 AT:9 CH:9 PG:10 SL:9 BG:6 RS:7 SG:6 DK:6 FI:6 NO:6 LB:6 NI:7 SV:6 SK:5 CR:5 IE:5 NZ:5 LR:5 PS:5 OM:5 MR:5 KW:5 PA:4 HR:4 GE:4 ER:4 UY:3 BA:3 AM:3 LT:3 AL:3 MN:3 JM:3 QA:3 NA:3 BW:3 MD:3 GM:3 GA:2 LS:2 SI:2 LV:2 MK:2 XK:2 TT:1 EE:1 MU:1 GQ:2 FJ:1 CY:1 SZ:1 DJ:1 RE:1 KM:1 GU:1 BH:2 BT:1 MV:0.5 BZ:0.4 CV:0.5 SR:0.6 GY:0.8 SB:0.8 TL:1.4`.split(' ').map((pair) => {
  const [id, value] = pair.split(':'); return [id, Number(value)];
})) as Record<string, number>;
// Rounded estimates in millions for countries outside the main table.
const smallerCountries: Record<string, number> = {
  AD: .083, AG: .094, BS: .4, BB: .28, BN: .46, CF: 5.5, CG: 6.5, CU: 10.9, DM: .066, DO: 11.5,
  GD: .117, GW: 2.25, IS: .39, KI: .14, KG: 7.3, LA: 7.9, LY: 7.5, LI: .04, LU: .68,
  MT: .55, MH: .042, FM: .11, MC: .038, ME: .63, NR: .012, PW: .018, PY: 7,
  KN: .047, LC: .18, VC: .10, WS: .22, SM: .034, ST: .24, SC: .13, SS: 12.2, TG: 9.7,
  TO: .10, TM: 7.6, TV: .010, VU: .34,
};

const currencies: Record<string, string> = {};
const currencyGroups: Record<string, string> = {
  USD: 'US FM MH PW TL EC SV ZW', EUR: 'AD AT BE CY DE EE ES FI FR GR IE IT LT LU LV MC ME MT NL PT SI SK SM VA XK',
  XOF: 'BJ BF CI GN GW ML NE SN TG', XAF: 'CM CF TD CG GQ GA', XCD: 'AG DM GD KN LC VC',
  GBP: 'GB', CAD: 'CA', AUD: 'AU KI NR TV', NZD: 'NZ', BRL: 'BR', KRW: 'KR', GTQ: 'GT', ZWG: 'ZW',
  AFN: 'AF', ALL: 'AL', DZD: 'DZ', AOA: 'AO', ARS: 'AR', AMD: 'AM', AZN: 'AZ', BSD: 'BS', BHD: 'BH', BDT: 'BD', BBD: 'BB', BYN: 'BY', BZD: 'BZ', BTN: 'BT', BOB: 'BO', BAM: 'BA', BWP: 'BW', BND: 'BN', BGN: 'BG', BIF: 'BI', CVE: 'CV', KHR: 'KH', CLP: 'CL', CNY: 'CN', COP: 'CO', KMF: 'KM', CRC: 'CR', CDF: 'CD', DJF: 'DJ', DOP: 'DO', EGP: 'EG', ERN: 'ER', SZL: 'SZ', ETB: 'ET', FJD: 'FJ', GEL: 'GE', GHS: 'GH', GMD: 'GM', GNF: 'GN', GYD: 'GY', HTG: 'HT', HNL: 'HN', HUF: 'HU', ISK: 'IS', INR: 'IN', IDR: 'ID', IRR: 'IR', IQD: 'IQ', ILS: 'IL PS', JMD: 'JM', JPY: 'JP', JOD: 'JO', KZT: 'KZ', KES: 'KE', KWD: 'KW', KGS: 'KG', LAK: 'LA', LBP: 'LB', LSL: 'LS', LRD: 'LR', LYD: 'LY', CHF: 'LI CH', MGA: 'MG', MWK: 'MW', MYR: 'MY', MVR: 'MV', MRU: 'MR', MUR: 'MU', MXN: 'MX', MDL: 'MD', MNT: 'MN', MAD: 'MA', MZN: 'MZ', MMK: 'MM', NAD: 'NA', NPR: 'NP', NIO: 'NI', NGN: 'NG', KPW: 'KP', NOK: 'NO', OMR: 'OM', PKR: 'PK', PAB: 'PA', PGK: 'PG', PYG: 'PY', PEN: 'PE', PHP: 'PH', PLN: 'PL', QAR: 'QA', RON: 'RO', RUB: 'RU', RWF: 'RW', WST: 'WS', STN: 'ST', SAR: 'SA', RSD: 'RS', SCR: 'SC', SLE: 'SL', SGD: 'SG', SBD: 'SB', SOS: 'SO', ZAR: 'ZA', SSP: 'SS', LKR: 'LK', SDG: 'SD', SRD: 'SR', SEK: 'SE', SYP: 'SY', TJS: 'TJ', TZS: 'TZ', THB: 'TH', TOP: 'TO', TTD: 'TT', TND: 'TN', TRY: 'TR', TMT: 'TM', UGX: 'UG', UAH: 'UA', AED: 'AE', UYU: 'UY', UZS: 'UZ', VUV: 'VU', VES: 'VE', VND: 'VN', YER: 'YE', ZMW: 'ZM', TWD: 'TW', XPF: 'WF', CUP: 'CU', MKD: 'MK', KID: 'KI', XAF2: 'BI?', GNF2: 'GN?'
};
for (const [currency, list] of Object.entries(currencyGroups)) for (const code of list.split(' ')) if (!code.endsWith('?')) currencies[code] = currency.replace(/\d+$/, '');
Object.assign(currencies, { BG: 'EUR', HR: 'EUR', CZ: 'CZK', DK: 'DKK', KI: 'AUD' });
const currencyNames: Record<string, string> = { USD: 'US dollar', EUR: 'Euro', GBP: 'Pound sterling', CAD: 'Canadian dollar', AUD: 'Australian dollar', NZD: 'New Zealand dollar', INR: 'Indian rupee', PKR: 'Pakistani rupee', BDT: 'Bangladeshi taka', CNY: 'Chinese yuan', JPY: 'Japanese yen', KRW: 'South Korean won', RUB: 'Russian ruble', BRL: 'Brazilian real', MXN: 'Mexican peso', XOF: 'West African CFA franc', XAF: 'Central African CFA franc', XCD: 'East Caribbean dollar', XPF: 'CFP franc' };
const symbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', CAD: 'C$', AUD: 'A$', NZD: 'NZ$', INR: '₹', PKR: '₨', BDT: '৳', CNY: '¥', JPY: '¥', KRW: '₩', RUB: '₽', BRL: 'R$', MXN: '$', GTQ: 'Q', ZWG: 'ZiG', XOF: 'CFA', XAF: 'FCFA', XCD: 'EC$', XPF: '₣' };
function currencySymbol(code: string) {
  if (symbols[code]) return symbols[code];
  return new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' })
    .formatToParts(0).find((part) => part.type === 'currency')?.value ?? code;
}
const perUSD: Record<string, number> = {
  GTQ: 7.75, QAR: 3.64, USD: 1, EUR: .92, GBP: .79, CAD: 1.37, AUD: 1.52, NZD: 1.65, CZK: 23, DKK: 6.85, INR: 84, PKR: 278, BDT: 120, CNY: 7.2, JPY: 150,
  KRW: 1380, RUB: 90, BRL: 5.8, MXN: 17.5, IDR: 16000, VND: 25000, NGN: 1500, EGP: 50, TRY: 35, XOF: 600, XAF: 600,
  XCD: 2.7, XPF: 110, AFN: 70, ALL: 93, DZD: 135, AOA: 900, ARS: 1000, AMD: 390, AZN: 1.7, BSD: 1, BHD: .376,
  BBD: 2, BYN: 3.2, BZD: 2, BTN: 84, BOB: 6.9, BAM: 1.8, BWP: 13.5, BND: 1.35, BGN: 1.8, BIF: 2900, CVE: 100,
  KHR: 4000, CLP: 950, COP: 4100, KMF: 450, CRC: 510, CDF: 2800, DJF: 178, DOP: 60, ERN: 15, SZL: 18, ETB: 56,
  FJD: 2.25, GMD: 67, GEL: 2.7, GHS: 15, GNF: 8600, GYD: 210, HTG: 130, HNL: 25, HUF: 365, ISK: 140, IRR: 42000,
  IQD: 1300, ILS: 3.7, JMD: 155, JOD: .71, KZT: 480, KES: 130, KID: 1.5, KWD: .31, KGS: 89, LAK: 21000, LBP: 89500,
  LSL: 18, LRD: 190, LYD: 4.8, MGA: 4500, MWK: 1700, MYR: 4.7, MVR: 15.4, MRU: 39, MUR: 46, MDL: 18, MNT: 3400,
  MAD: 10, MZN: 64, MMK: 2100, NAD: 18, NPR: 134, NIO: 37.2, KPW: 9000, MKD: 57, NOK: 10.8, OMR: .385, PAB: 1,
  PGK: 3.8, PYG: 7500, PEN: 3.7, PHP: 58, PLN: 4, RON: 4.6, RWF: 1350, WST: 2.7, STN: 22, SAR: 3.75, RSD: 108,
  SCR: 13.5, SLE: 23, SGD: 1.35, SBD: 8.3, SOS: 570, ZAR: 18, SSP: 600, LKR: 300, SDG: 600, SRD: 37, SEK: 10.5,
  CHF: .9, SYP: 13000, TJS: 11, TZS: 2600, THB: 36, TOP: 2.35, TTD: 6.8, TND: 3.1, TMT: 3.5, UGX: 3700,
  UAH: 42, AED: 3.67, UYU: 42, UZS: 12500, VUV: 120, VES: 40, YER: 250, ZMW: 27, ZWG: 13, TWD: 32, CUP: 24,
};

const languageByCountry: Record<string, string> = Object.fromEntries(`en:US,CA,GB,IE,AU,NZ,SG,NG,GH,KE,UG,ZA,ZW,ZM,MW,LR,SL,GM,JM,BS,BB,BZ,AG,DM,GD,KN,LC,VC,TT,IN? fr:FR,BE,LU,MC,CD,CG,CI,SN,ML,NE,BF,BJ,TG,GN,GA,CM,CF,TD,MG,HT,BI,RW,SC,KM,MA? es:MX,GT,SV,HN,NI,CR,PA,CO,VE,EC,PE,BO,PY,CL,AR,UY,ES,CU,DO,PR? pt:BR,PT,AO,MZ,CV,GW,ST? ar:DZ,EG,LY,MA,TN,SD,MR,EH,PS,IL?,JO,LB,SY,IQ,SA,YE,OM,AE,QA,BH,KW? fa:IR,AF? ur:PK? hi:IN? bn:BD? zh:CN,TW? ja:JP ko:KR,KP? id:ID ms:MY,BN tl:PH th:TH vi:VN km:KH lo:LA my:MM ne:NP si:LK dz:BT dv:MV kk:KZ ky:KG tg:TJ tk:TM uz:UZ ru:RU,BY,KZ?,KG?,TJ?,TM?,UZ?,UA? uk:UA pl:PL cs:CZ sk:SK hu:HU ro:RO md? bg:BG el:GR, CY? tr:TR,AZ? sq:AL sr:RS,BA,ME,XK? hr:HR bs:BA et:EE lv:LV lt:LT fi:FI sv:SE,FI? no:NO da:DK is:IS nl:NL,BE,SR? de:DE,AT,CH,LI fr? ka:GE hy:AM az:AZ mk:MK`.split(' ').flatMap((item) => {
  const [language, countries] = item.split(':');
  if (!language || !countries) return [];
  return countries.split(',').filter((code) => !code.endsWith('?')).map((code) => [code, language]);
}));

const templateByRegion: Record<CountryRegion, string> = { north_america: 'us_style', latin_america: 'latin_america_style', western_europe: 'continental_europe_style', eastern_europe: 'continental_europe_style', north_africa_middle_east: 'middle_east_north_africa_style', sub_saharan_africa: 'sub_saharan_africa_style', south_asia: 'south_asia_style', east_asia: 'east_asia_style', southeast_asia: 'east_asia_style', central_asia: 'continental_europe_style', oceania: 'british_style', caribbean_pacific: 'british_style' };
const namePoolByRegion: Record<CountryRegion, string> = { north_america: 'north_american', latin_america: 'latin_american', western_europe: 'western_european', eastern_europe: 'eastern_european', north_africa_middle_east: 'arabian', sub_saharan_africa: 'west_african', south_asia: 'south_asian', east_asia: 'east_asian', southeast_asia: 'southeast_asian', central_asia: 'central_asian', oceania: 'oceania', caribbean_pacific: 'caribbean' };
const festivalFor = (id: string, region: CountryRegion) => {
  if ('IN NP LK'.split(' ').includes(id)) return ['new_year', 'diwali'];
  if ('CN TW VN KR KP SG'.split(' ').includes(id)) return ['new_year', 'lunar_new_year'];
  if ('IR TJ UZ KZ KG TM AZ'.split(' ').includes(id)) return ['new_year', 'nowruz'];
  if ('BR AR TT JM BB HT CU DO'.split(' ').includes(id)) return ['new_year', 'carnival'];
  if (region === 'north_africa_middle_east' || ['BD','PK','ID','MY'].includes(id)) return ['new_year', 'eid'];
  if (['US','CA','GB','AU','NZ','PH','ZA','DE','FR','IT','ES','MX'].includes(id)) return ['new_year', 'winter_lights'];
  return ['new_year'];
};
const regionTraits: Record<CountryRegion, { wage: number; expectancy: number; fertility: number; urban: number; tax: 'low' | 'medium' | 'high'; healthcare: 'free' | 'mixed' | 'expensive'; household: 'nuclear' | 'extended_common' | 'mixed'; movingOut: 'late' | 'mixed' | 'early'; dating: 'conservative' | 'moderate' | 'open'; poolPrefix?: string }> = {
  north_america: { wage: 8, expectancy: 78, fertility: 1.7, urban: 0.82, tax: 'medium', healthcare: 'expensive', household: 'nuclear', movingOut: 'early', dating: 'open' },
  latin_america: { wage: 4, expectancy: 75, fertility: 1.9, urban: 0.79, tax: 'medium', healthcare: 'mixed', household: 'extended_common', movingOut: 'mixed', dating: 'moderate' },
  western_europe: { wage: 8, expectancy: 81, fertility: 1.6, urban: 0.78, tax: 'high', healthcare: 'free', household: 'nuclear', movingOut: 'early', dating: 'open' },
  eastern_europe: { wage: 5, expectancy: 74, fertility: 1.6, urban: 0.68, tax: 'medium', healthcare: 'mixed', household: 'mixed', movingOut: 'mixed', dating: 'moderate' },
  north_africa_middle_east: { wage: 4, expectancy: 73, fertility: 2.4, urban: 0.67, tax: 'medium', healthcare: 'mixed', household: 'extended_common', movingOut: 'late', dating: 'conservative' },
  sub_saharan_africa: { wage: 2, expectancy: 64, fertility: 4.1, urban: 0.45, tax: 'medium', healthcare: 'mixed', household: 'extended_common', movingOut: 'mixed', dating: 'moderate' },
  south_asia: { wage: 2, expectancy: 69, fertility: 2.1, urban: 0.37, tax: 'medium', healthcare: 'mixed', household: 'extended_common', movingOut: 'late', dating: 'conservative' },
  east_asia: { wage: 7, expectancy: 80, fertility: 1.4, urban: 0.78, tax: 'high', healthcare: 'mixed', household: 'nuclear', movingOut: 'mixed', dating: 'moderate' },
  southeast_asia: { wage: 4, expectancy: 72, fertility: 2, urban: 0.53, tax: 'medium', healthcare: 'mixed', household: 'mixed', movingOut: 'mixed', dating: 'moderate' },
  central_asia: { wage: 3, expectancy: 70, fertility: 2.7, urban: 0.55, tax: 'medium', healthcare: 'mixed', household: 'extended_common', movingOut: 'late', dating: 'conservative' },
  oceania: { wage: 8, expectancy: 80, fertility: 1.7, urban: 0.79, tax: 'medium', healthcare: 'mixed', household: 'nuclear', movingOut: 'early', dating: 'open' },
  caribbean_pacific: { wage: 4, expectancy: 74, fertility: 2, urban: 0.65, tax: 'medium', healthcare: 'mixed', household: 'mixed', movingOut: 'mixed', dating: 'moderate' },
};
const languageDefaults: Record<CountryRegion, string> = { north_america: 'en', latin_america: 'es', western_europe: 'en', eastern_europe: 'ru', north_africa_middle_east: 'ar', sub_saharan_africa: 'en', south_asia: 'hi', east_asia: 'zh', southeast_asia: 'id', central_asia: 'ru', oceania: 'en', caribbean_pacific: 'en' };
const localLanguages: Record<string, string> = {
  AF: 'ps', AR: 'es', AD: 'ca', AZ: 'az', BD: 'bn', BF: 'mos', BI: 'rn', BJ: 'fon', BN: 'ms', BT: 'dz',
  BW: 'tn', BY: 'be', CD: 'ln', CF: 'sg', CG: 'ln', CI: 'dyu', CM: 'fr', CV: 'kea', CY: 'el', DJ: 'so',
  DZ: 'ar', EE: 'et', ER: 'ti', ET: 'am', FJ: 'fj', FM: 'chk', GE: 'ka', GH: 'ak', GM: 'mnk', GN: 'ff',
  GQ: 'es', GW: 'pov', HK: 'yue', HT: 'ht', IL: 'he', IN: 'hi', IS: 'is', KE: 'sw', KI: 'gil', KM: 'swb',
  KR: 'ko', KP: 'ko', KZ: 'kk', LA: 'lo', LC: 'acf', LS: 'st', LU: 'lb', LV: 'lv', LY: 'ar', MD: 'ro',
  MG: 'mg', MH: 'mh', ML: 'bm', MN: 'mn', MR: 'ar', MT: 'mt', MU: 'mfe', MV: 'dv', MW: 'ny', MZ: 'pt',
  NA: 'kj', NE: 'ha', NG: 'ha', NR: 'na', PA: 'es', PG: 'tpi', PK: 'ur', PW: 'pau', RW: 'rw', SB: 'pis',
  SC: 'crs', SD: 'ar', SI: 'sl', SN: 'wo', SO: 'so', SR: 'nl', SS: 'din', ST: 'pt', SZ: 'ss', TD: 'ar',
  TL: 'tet', TN: 'ar', TO: 'to', TV: 'tvl', TW: 'zh', TZ: 'sw', UG: 'lg', UY: 'es', VA: 'it', VU: 'bi',
  WS: 'sm', XK: 'sq', ZA: 'zu', ZM: 'bem', ZW: 'sn',
};
const otherLanguages: Record<string, readonly string[]> = {
  AF: ['fa'], BE: ['fr', 'de'], CA: ['fr'], CH: ['fr', 'it'], CN: ['yue'], ET: ['om', 'ti'],
  FI: ['sv'], IN: ['en', 'bn'], KE: ['en'], KZ: ['ru'], LK: ['ta'], NG: ['en', 'yo'], NZ: ['mi'],
  PK: ['pa', 'en'], PS: ['en'], SA: ['en'], SG: ['zh', 'ms'], TW: ['nan'], GB: ['cy'], US: ['es'],
  ZA: ['en', 'af'], ZW: ['en', 'nd'],
};
const poolOverrides: Record<string, string> = {
  AF: 'persian', AE: 'arabian', BD: 'bengali', BH: 'arabian', CN: 'chinese', GB: 'western_european',
  IQ: 'arabian', IR: 'persian', JP: 'japanese', JO: 'arabian', KP: 'korean', KR: 'korean', KW: 'arabian',
  LB: 'arabian', NG: 'west_african', OM: 'arabian', PK: 'pakistani', PS: 'arabian', QA: 'arabian', SA: 'arabian',
  SY: 'arabian', TW: 'chinese', YE: 'arabian',
};
const wageOverrides: Record<string, number> = { US: 9, CA: 8, CH: 10, NO: 10, LU: 10, IE: 9, SG: 9, AU: 9, NZ: 8, JP: 8, KR: 8, DE: 8, GB: 8, FR: 8, ES: 6, IT: 7, AE: 9, QA: 9, SA: 7, IL: 8, BR: 5, MX: 4, CN: 6, RU: 5, IN: 3, PK: 2, BD: 2, NG: 2, ZA: 4, EG: 3, KE: 2, ET: 1 };
const wealthByWage: Record<number, Record<WealthBand, number>> = {
  1: { poor: .55, lower_middle: .3, middle: .12, upper_middle: .025, rich: .005 },
  2: { poor: .35, lower_middle: .38, middle: .2, upper_middle: .06, rich: .01 },
  3: { poor: .23, lower_middle: .37, middle: .27, upper_middle: .11, rich: .02 },
  4: { poor: .16, lower_middle: .31, middle: .32, upper_middle: .17, rich: .04 },
  5: { poor: .11, lower_middle: .25, middle: .34, upper_middle: .23, rich: .07 },
  6: { poor: .08, lower_middle: .19, middle: .34, upper_middle: .29, rich: .1 },
  7: { poor: .06, lower_middle: .15, middle: .32, upper_middle: .33, rich: .14 },
  8: { poor: .045, lower_middle: .12, middle: .29, upper_middle: .36, rich: .185 },
  9: { poor: .035, lower_middle: .1, middle: .27, upper_middle: .38, rich: .215 },
  10: { poor: .025, lower_middle: .08, middle: .24, upper_middle: .4, rich: .255 },
};

export const countries: Country[] = ids.map((id) => {
  const region = [...inRegion].find(([code]) => code === id)?.[1] ?? 'caribbean_pacific';
  const profile = regionTraits[region];
  const wageIndex = wageOverrides[id] ?? profile.wage;
  const currencyCode = currencies[id];
  const languageId = localLanguages[id] ?? languageByCountry[id] ?? languageDefaults[region];
  const poolId = namePoolByRegion[region];
  const namePool = region === 'sub_saharan_africa' ? (['SN','ML','NE','BF','CI','BJ','TG','GN','GW'].includes(id) ? 'west_african' : ['ZA','BW','LS','SZ','NA'].includes(id) ? 'southern_african' : 'east_african') : region === 'north_africa_middle_east' ? (['IR','TJ'].includes(id) ? 'persian' : 'north_african') : poolId;
  const langShare = ['en','es','fr','pt','ar','zh','hi','ru'].includes(languageId) ? 0.7 : 0.55;
  const income = [0, 1800, 3500, 6500, 10000, 16000, 23000, 33000, 48000, 70000, 95000][wageIndex];
  const displayName = commonNames[id] ?? names.of(id) ?? id;
  const currencyName = currencyNames[currencyCode] ?? new Intl.DisplayNames(['en'], { type: 'currency' }).of(currencyCode) ?? currencyCode;
  const populationMillions = population[id] ?? smallerCountries[id];
  const household = profile.household;
  return {
    id, name: displayName, approx: true, region, populationMillions,
    currency: { code: currencyCode, symbol: currencySymbol(currencyCode), name: currencyName, perUSD: perUSD[currencyCode] },
    wageIndex, medianIncomeUSD: income, costOfLivingIndex: Math.max(.3, Math.min(2, Number((0.35 + wageIndex * 0.14).toFixed(2)))),
    taxProfile: profile.tax, taxBrackets: [{ upTo: income * .35, rate: .05 }, { upTo: income, rate: .12 }, { upTo: income * 2.5, rate: profile.tax === 'high' ? .28 : .22 }, { upTo: null, rate: profile.tax === 'high' ? .38 : .3 }],
    healthcare: profile.healthcare, lifeExpectancy: profile.expectancy, fertilityRate: profile.fertility, urbanShare: profile.urban,
    inflationBase: region === 'north_africa_middle_east' || region === 'sub_saharan_africa' ? 5 : 2.8, economyVolatility: region === 'sub_saharan_africa' ? .48 : region === 'north_africa_middle_east' ? .38 : .24,
    wealthDistribution: wealthByWage[wageIndex], schoolTemplate: templateByRegion[region],
    languages: [{ id: languageId, share: langShare, role: 'mother' as const },
      ...[...new Set([...(otherLanguages[id] ?? []), 'en'])].filter((language) => language !== languageId)
        .map((language, i, others) => ({ id: language, share: (1 - langShare) / others.length, role: i === 0 ? 'common_second' as const : 'official' as const }))],
    namePool: poolOverrides[id] ?? namePool, festivals: festivalFor(id, region),
    norms: { movingOut: profile.movingOut, marriageNorm: region === 'north_africa_middle_east' || region === 'south_asia' ? 'mixed' as const : region === 'sub_saharan_africa' ? 'mixed' as const : 'free_choice' as const, datingOpenness: profile.dating, householdStyle: household },
    legal: { workAge: region === 'south_asia' || region === 'sub_saharan_africa' ? 15 : 16, drivingAge: region === 'north_america' ? 16 : 18, marriageAgeMin: 18, drinkingAge: ['IR','SA','KW','AF','BD','MV'].includes(id) ? null : 18, votingAge: 18, retirementAgeTypical: 65, pensionLevel: wageIndex < 3 ? 'low' as const : wageIndex >= 8 ? 'high' as const : 'medium' as const },
    visaTier: wageIndex >= 8 ? 1 : wageIndex >= 5 ? 2 : wageIndex >= 3 ? 3 : 4,
  };
});

const countryIndex = new Map(countries.map((country) => [country.id, country]));
export function countryById(id: string) { return countryIndex.get(id); }
export const countryTotalPopulation = () => countries.reduce((sum, country) => sum + country.populationMillions, 0);
export const schoolTemplateCounts = () => Object.fromEntries(templateIds.map((id) => [id, countries.filter((country) => country.schoolTemplate === id).length]));
