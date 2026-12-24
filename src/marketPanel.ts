import {introduce} from './sim/features';
import {type Save,yearsAt} from './life';
import {exchange as c,life} from './config';
import {m,sectors,companies} from './data/market';
import {stockNewsAllowed} from './entitlements';
import {trade,securities,local,portfolio,gainsTax} from './market';
import {format} from './money';
import {element,button} from './screens';
export function investments(s:Save,panel:HTMLDialogElement,refresh:(name:string)=>void){
 if(yearsAt(s.ageMonths)<c.age)return;
 const t=s.market,box=element('details','teen-section'),paid=stockNewsAllowed();
 box.dataset.asset=m.title;const summary=element('summary','',m.title);box.append(summary);introduce(summary,s.featureSeen,'investments');panel.append(box);
 const line=(...items:(string|number)[])=>box.append(element('p','',items.join(' · ')));
 const action=(label:string,fn:()=>void)=>{
  const btn=button(label,()=>{fn();refresh(m.title)},'quiet-button');box.append(btn);return btn;
 };
 const fmt=(v:number)=>format(s,local(s,v)),percent=(v:number)=>v*life.points+'%';
 line(m.portfolio,format(s,portfolio(s)),m.realised,fmt(t.realised),m.paid,fmt(t.dividends));
 t.quotes.forEach((q,i)=>{if(q.count)line(securities[i].ticker,m.hold,q.count,m.value,fmt(q.count*q.price),m.gains,fmt(q.price*q.count-q.basis))});
 if(!paid)line(m.news,'🔒',m.locked);
 const index=t.selected,q=t.quotes[index];
 const title=(i:number)=>{
  const v=securities[i],a=t.quotes[i],h=a.history;
  return [v.ticker,v.name,companies[i]?sectors[companies[i].sector]:m.fund,fmt(a.price),m.trend[1+Math.sign(a.price-(h[h.length-2]??a.price))]].join(' · ');
 };
 if(!q){
  if(paid){
   const feed=element('details','teen-section');feed.append(element('summary','',m.news));
   for(const item of t.news)feed.append(element('p','',[item.rumour?m.rumour:'',item.ticker,item.headline,item.cause].filter(Boolean).join(' · ')));
   box.append(feed);
  }
  securities.forEach((_,i)=>action(title(i),()=>t.selected=i));return;
 }
 action(m.back,()=>t.selected=-1);line(title(index));
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'polyline');
 const [width,height]=c.chart,h=q.history,min=Math.min(...h),range=Math.max(...h)-min;
 svg.setAttribute('viewBox',[0,0,width,height].join(' '));svg.setAttribute('width','100%');svg.setAttribute('aria-label',m.history);
 path.setAttribute('points',h.map((v,i)=>[width*i/Math.max(1,h.length-1),range?height*(1-(v-min)/range):height/2].join(',')).join(' '));
 path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','2');path.setAttribute('fill','none');svg.append(path);box.append(svg);
 if(paid&&companies[index])line(m.why,q.why);
 const n=c.lots[t.lot],cost=n*q.price;
 line(m.fee,percent(c.fee),m.tax,percent(gainsTax(s)));
 action(m.units+' · '+n,()=>t.lot=(t.lot+1)%c.lots.length);
 action(m.buy+' · '+fmt(cost*(1+c.fee)),()=>trade(s,index,true)).disabled=local(s,cost*(1+c.fee))>s.cash;
 const gain=cost*(1-c.fee)-q.basis*n/(q.count||1);
 action(m.sell+' · '+fmt(cost*(1-c.fee)-Math.max(0,gain)*gainsTax(s)),()=>trade(s,index,false)).disabled=q.count<n;
}
