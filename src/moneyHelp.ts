import {finance,life,relations} from './config';
import {isSibling} from './data/family';
import {personAge,record,yearsAt,type Save} from './life';
import {borrow,format,loan,rounded,wage} from './money';
import {helpText as x,labels} from './data/money';
import {button,dialog,element,openDialog} from './screens';

export const outOfCash=(s:Save)=>yearsAt(s.ageMonths)>=finance.adult&&s.cash<=0&&!s.legacy.ending;
export function lenders(s:Save){
 const h=s.relations;
 const names=s.people.filter(p=>p.id==='mother'||p.id==='father'||p.id==='grandparent'||(isSibling(p.id)&&personAge(p,s.ageMonths)>=finance.adult)).map(p=>p.name);
 if(h.partner&&!h.separated&&h.partner.age>=finance.adult&&h.partner.stage!=='met')names.push(h.partner.name);
 for(const friend of h.friends)if(!friend.rival&&friend.closeness>=relations.friends.close&&friend.lastInteraction!==s.ageMonths)names.push(friend.name);
 return [...new Set(names)];
}
export function requestHelp(s:Save,name:string){
 const h=s.relations;
 if(!outOfCash(s)||h.friendDebt||!lenders(s).includes(name))return;
 const amount=rounded(wage(s)*relations.friends.loan);
 if(!(amount>0))return;
 h.friendDebt=amount;h.friendDue=s.ageMonths+life.monthsPerYear;
 s.cash=rounded(s.cash+amount);
 const friend=h.friends.find(v=>v.name===name);
 if(friend)friend.lastInteraction=s.ageMonths;
 record(s,[name,x.lent,format(s,amount)].join(' · '),['friend']);
}
type Add=(label:string,fn:()=>void)=>HTMLButtonElement;
export function helpRows(s:Save,add:Add,line:(v:string)=>void,bank=true){
 const h=s.relations,m=s.money,fmt=(n:number)=>format(s,n);
 if(!outOfCash(s))return;
 if(bank){
  line(x.zero);
  if(m.loans.bank.balance)line(x.existing);
  else if(m.missed>=finance.refuse)line(x.blocked);
  else if(m.loanMonth===s.ageMonths)line(x.wait);
  else{
   const n=Math.round(wage(s)*finance.limit.bank),d=loan('bank',n);
   line([labels.interest,Math.round(d.rate*life.points)+'%',labels.minimum,fmt(d.minimum),d.term,x.months].join(' · '));
   add(x.bank+' · '+fmt(n),()=>borrow(s,'bank',n));
  }
 }
 if(h.friendDebt){line([fmt(h.friendDebt),x.due,Math.max(0,h.friendDue-s.ageMonths),x.months].join(' '));return}
 const names=lenders(s);
 if(!names.length){line(x.none);return}
 line(x.term+' · '+fmt(rounded(wage(s)*relations.friends.loan)));
 for(const name of names)add(x.ask+' '+name,()=>requestHelp(s,name));
}
export function showMoneyHelp(ui:HTMLElement,s:Save,commit:(s:Save)=>void){
 const panel=dialog(ui,x.title,'teen-sheet');
 const line=(v:string)=>panel.append(element('p','',v));
 const draw=()=>{
  panel.replaceChildren(element('h2','',x.title));
  line(s.name+' · '+labels.cash+' · '+format(s,s.cash));
  panel.append(button(x.back,()=>panel.close(),'button primary'));
  const add:Add=(label,fn)=>{
   const b=button(label,()=>{
    const before=s.cash,notice=s.money.notice;
    fn();const result=s.cash>before?x.approved+' · '+format(s,s.cash-before):s.money.notice;
    s.money.notice=notice;commit(s);draw();line(result);
   },'quiet-button');panel.append(b);return b;
  };
  helpRows(s,add,line);
 };
 draw();openDialog(panel);
}
