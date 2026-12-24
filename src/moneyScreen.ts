import {type Save,yearsAt} from './life';
import {withdrawalPicker} from './ui/withdraw';
import {dialog,button,element,openDialog} from './screens';
import {finance as c,life} from './config';
import {labels as x} from './data/money';
import {outOfCash,helpRows} from './moneyHelp';
import {overdue} from './data/money';
import {assetsPanel,moneyChoice} from './assetsScreen';
import {format,netWorth,summary,borrow,wage,transfer,repay,creditBand,debts} from './money';
export function moneyPanel(ui:HTMLElement,initial:Save,commit:(s:Save)=>void,done:()=>void){
 const s=structuredClone(initial),m=s.money,panel=dialog(ui,x.title,'teen-sheet');
 const teen=yearsAt(s.ageMonths)<c.adult;
 const fmt=(v:number)=>format(s,v);
 const line=(label:string,v:string)=>panel.append(element('p','',label+' · '+v));
 panel.addEventListener('cancel',e=>e.preventDefault());panel.addEventListener('close',done);
 function draw(){
  const top=panel.scrollTop;
  panel.replaceChildren(element('h2','',x.title));
  const add=(label:string,fn:()=>void,active=false)=>{
   const b=button(label,()=>{fn();commit(s);if(panel.open)draw()},active?'button primary':'quiet-button');
   panel.append(b);return b;
  };
  if(outOfCash(s))helpRows(s,add,v=>panel.append(element('p','',v)));
  if(moneyChoice(s,panel,()=>{commit(s);panel.close()}))return;
  if(m.notice){panel.append(element('p','',m.notice));add(x.next,()=>{m.notice='';panel.close()},true);return}
  line(teen?x.pocket:x.cash,fmt(teen?s.teen.money:s.cash));line(x.savings,fmt(m.savings));
  if(m.arrears)line(overdue,fmt(m.arrears));
  if(!teen)line(x.wealth,fmt(netWorth(s)));
  add(x.close,()=>panel.close(),true);
  const amount=Math.round((teen?s.teen.money:s.cash)*c.transfer);
  if(amount>0)add(x.save+' · '+fmt(amount),()=>transfer(s,amount));
  if(m.savings>0)withdrawalPicker(s,add);
  if(teen)return;
  const totals=summary(m.lines);
  panel.append(element('h2','',x.summary));
  line(x.incoming,fmt(totals.income));line(x.outgoing,fmt(totals.out));line(x.change,fmt(totals.delta));
  if(totals.out)line(x.biggest,x.lines[totals.biggest]+' · '+fmt(m.lines[totals.biggest]));
  const details=element('details','teen-section');details.append(element('summary','',x.report));
  for(const key of Object.keys(m.lines) as (keyof typeof m.lines)[])details.append(element('p','',x.lines[key]+' · '+fmt(m.lines[key])));
  panel.append(details);
  if(!s.work.prison)assetsPanel(s,panel,name=>{
   commit(s);draw();
   panel.querySelectorAll('details').forEach(v=>{if(v.dataset.asset===name){v.open=true;v.scrollIntoView({block:"start"})}});
  });
  line(x.credit,x.scores[creditBand(s)]);
  for(const debt of debts(s)){
   line(x.loans[debt.type],fmt(debt.balance));
   line(x.interest,(debt.rate*life.points).toFixed(1)+'% · '+x.minimum+' '+fmt(debt.minimum));
   if(s.cash>0)add(x.pay+' · '+x.loans[debt.type],()=>repay(s,debt,Math.min(s.cash,debt.balance)));
  }
  for(const key of ['bank','card'] as const){
   const value=Math.round(wage(s)*c.limit[key]);
   if(!(key==='bank'&&outOfCash(s))&&!m.loans[key].balance)add(x.borrow+' · '+x.loans[key]+' · '+fmt(value),()=>borrow(s,key,value));
  }
  panel.scrollTop=top;
 }
 draw();openDialog(panel);
}
