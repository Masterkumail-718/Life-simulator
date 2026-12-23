import {exchange as c} from '../config';
export const sectors=['Technology','Energy','Food','Health','Banking','Transport','Retail','Industry'];
const rows=['ALV Alvori','RNT Runnel Tide','PIP Pippin Fields','CLM Calmere','WFD Westford Ledger','LXT Lexton Rail','ORV Orvio Goods','KDF Keld Forge','VXI Vexili','SUN Sunstead Grid','HBR Harbour Roots','WLL Wellwild','NBR Northbridge Vault','SKY Skytrail Cargo','BKT Basketvale','MRR Marrow Works','AXL Axelune','ELN Eluna Power','TFF Taffy Grove','NVM Novem Care','CRN Cairn Mutual','FRT Fernroute','GLD Gildwick','DRM Dorem Metals','QBI Quillbyte','BZR Breeze Ridge','YRW Yarrow Pantry','PIC Pico Clinic','TLR Teller Vale','JET Jetleaf'];
export const companies=rows.map((row,i)=>{
 const [ticker,...words]=row.split(' '),j=i%c.size.length;
 return {ticker,name:words.join(' '),sector:i%sectors.length,size:c.size[j],volatility:c.volatility[j],dividend:c.yield[j],
 trend:(c.size[j]-c.size[1])*c.performance,pipeline:c.pipeline*c.size[j],leadership:c.lead+c.step*j,scandal:c.risk*c.size[j]};
});
export const funds=['ALL Broad index','DIG Technology index','SVR Savings fund','BND Short bond fund','RSE Reserve fund'].map((row,i)=>{
 const [ticker,...words]=row.split(' ');return {ticker,name:words.join(' '),safe:c.safe[i-2]??0};
});
export const events=[
 'Profit surprise|Costs fell faster than expected','Scandal breaks|A misconduct inquiry opened','New product launches|Early orders beat plans','New leader named|The board backed a new strategy','Merger agreed|Two teams will combine operations','Dividend cut|Cash is being kept in reserve',
 'Earnings miss|Sales slowed','Contract won|A large buyer signed on','Export growth|Overseas orders rose','Product delayed|Testing needs more time','Debt reduced|Interest costs eased','Input costs rise|Supplies cost more','Forecast raised|Demand looks stronger','Forecast lowered|Orders were cancelled','Expansion approved|Capacity will grow','Recall announced|Customers requested replacements','Speculative bubble|Buyers rushed in','Bubble deflates|Demand cooled','New partnership|Distribution widened','Office closes|Restructuring began','Strong quarter|Margins improved','Leadership dispute|The board split over plans'
].map((row,i)=>{const [headline,cause]=row.split('|');return {headline,cause,impact:c.impact[i]}});
export const m={
 title:'Investments',portfolio:'Portfolio',value:'Value',gains:'Unrealised gain',paid:'Dividends this month',realised:'Realised gain',hold:'Shares',news:'Market news',locked:'Unlock to see why prices move',why:'Why it moved',rumour:'Unconfirmed',friend:'A tip from a friend',fee:'Trading fee',tax:'Gain tax',buy:'Buy',sell:'Sell',units:'Quantity',back:'All investments',trend:['↘','→','↗'],history:'Monthly price history',sector:'Sector demand and trading activity',start:'No recent company news',double:'A holding doubled in value.',fund:'Fund',market:'Market',
 phases:{boom:'A boom lifted prices.',normal:'Trading settled into a normal rhythm.',slowdown:'The slowdown weighed on demand.',recession:'A market crash hit as recession put jobs at risk.'},
 panic:['Selling at a loss left you shaken.','A rushed sale made it hard to sleep.','A steep loss strained a conversation at home.'],
 frequent:['Constant trading cost you sleep.','Checking prices interrupted family time.','The pace of trading left you tense.']
};
