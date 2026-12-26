import {button,dialog,element,openDialog} from '../screens';
import {type Save,activityLock,yearsAt} from '../life';
import {finance,life,relations,healthRules as hc,assets,finale} from '../config';
import {format,wage,summary,debts,repay,transfer,borrow,pay,loan,residence} from '../money';
import {a} from '../data/assets';
import {labels} from '../data/money';
import {byKey,labels as jobs} from '../data/careers';
import {activities} from '../data/activities';
import {move,purchase,quote,rent,sell,car,carPrice,running,base,spend,proceeds,rentalIncome} from '../ownedAssets';
import {rentals,rounded} from '../money';
import {investments} from '../marketPanel';
import {tree} from '../legacy';
import {familyPanel,friendsPanel,moments} from '../homePanel';
import {childRows} from '../childrenPanel';
import {laterOptions,careOptions,familyCard} from '../laterPanel';
import {available,meet,ask,transition,actTogether,type Action,type Route} from '../relationships';
import {r} from '../data/relationships';
import {knownRelatives} from '../relationships';
import {family,isSibling} from '../data/family';
import {practice,petAct,adoptPet} from '../worldLife';
import {extra} from '../data/worldEvents';
import {h,habits} from '../data/conditions';
import {permitted,healthAction,healthCost,exercise,changeHabit} from '../health';
import {interview,listings,title,act,locations} from '../work';
import {ventures} from '../businessPanel';
import {leisure} from './leisure';
import {professionView} from './profession';
import {guidePanel,near} from './guide';
import {withdrawalPicker} from './withdraw';
import {specialistOptions} from './specialist';
import {paths} from './icons';
import type {Row,Actions} from './rows';
import {jobTitle} from './rows';
import {helpRows} from '../moneyHelp';
import {jobMoney} from './salary';
export function detail(ui:HTMLElement,s:Save,row:Row,actions:Actions,update:(s:Save)=>void,perform:(v:typeof activities[number])=>void,child:(id:number)=>void,quick=''){
 const k=row.key,m=s.money,j=s.work.job,w=s.wellness,fmt=(v:number)=>format(s,v),panel=dialog(ui,row.title,'teen-sheet detail-page');
 const business=ventures(s,panel,false);
 let target:HTMLElement=panel;
 const line=(v:string)=>target.append(element('p','',v));
 const card=(name:string)=>{target=element('article','optionCard');target.append(element('h3','',name));panel.append(target)};
 const exit=(fn:()=>void)=>{panel.close();fn()};
 const add=(label:string,fn:()=>void,_primary=false)=>{
  const b=button(label,()=>{fn();if(panel.open){update(s);draw()}},'quiet-button');target.append(b);return b;
 };
 const go=(label:string,action:string)=>add(label,()=>exit(actions[action]));
 function draw(){
  target=panel;panel.replaceChildren(button('← Back',()=>panel.close(),'quiet-button backRow'),element('h2','',row.title));
  if(m.notice&&row.tab==='money'){line(m.notice);add(labels.next,()=>m.notice='')}
  if(row.tab==='money')line(labels.cash+' · '+fmt(yearsAt(s.ageMonths)<finance.adult?s.teen.money:s.cash));
  if(leisure(panel,s,k,update))return;
  if(k.startsWith('job_')&&k!=='job_search'){professionView(s,k,line,add);return}
  switch(k){
   case 'budget':case 'taxes_pension':{
    const totals=summary(m.lines);if(k==='budget')line(labels.incoming+' '+fmt(totals.income)+' · '+labels.outgoing+' '+fmt(totals.out));
    for(const key of Object.keys(m.lines) as (keyof typeof m.lines)[])if(k==='budget'?m.lines[key]!==0:['tax','pension'].includes(key))line(labels.lines[key]+' · '+fmt(m.lines[key]));break}
   case 'pocket':case 'savings':{
    line(labels.savings+' · '+fmt(m.savings));
    const amount=Math.round((yearsAt(s.ageMonths)<finance.adult?s.teen.money:s.cash)*finance.transfer);
    if(quick!=="Withdraw"&&amount>0)add(labels.save+' '+fmt(amount),()=>transfer(s,amount));
    if(quick!=="Save"&&m.savings>0)withdrawalPicker(s,add);break}
   case 'debts':
    if(quick!=="Repay")helpRows(s,add,line);if(m.arrears)line('Unpaid bills · '+fmt(m.arrears));
    if(quick!=="Borrow")for(const d of debts(s)){line(labels.loans[d.type]+' · '+fmt(d.balance)+' · '+labels.minimum+' '+fmt(d.minimum));if(s.cash>0)add(labels.pay,()=>repay(s,d,Math.min(s.cash,d.balance)))}
    if(quick!=="Repay")for(const key of ['bank','card'] as const)if(!m.loans[key].balance&&(key!=='bank'||s.cash>0)){const n=Math.round(wage(s)*finance.limit[key]);add(labels.borrow+' · '+labels.loans[key]+' '+fmt(n),()=>borrow(s,key,n))}break;
   case 'home':case 'properties':{
    const extra=k==='properties';
    if(extra){
     const owned=rentals(m);
     line('Cash available · '+fmt(s.cash));
     if(owned.length){
      line('Rentals owned · '+owned.length+' · Total value '+fmt(m.investment));
      owned.forEach((p,i)=>{
       card('Rental '+(i+1)+' · '+a.tier[p.tier]);
       line('Value '+fmt(p.value)+' · Rent '+fmt(rentalIncome(s,p.tier))+'/month when occupied');
       line(p.debt.balance?'Mortgage '+fmt(p.debt.balance)+' · '+fmt(Math.min(p.debt.balance,p.debt.minimum))+'/month':'Paid in full');
       add('Sell · Net '+fmt(proceeds(p)),()=>sell(s,true,i));
      });
      target=panel;
     }
     if(!m.home){line('Buy your own home before adding a rental property.');break}
     if(s.university.mode!=='study')panel.append(element('h3','','Buy a rental property'));
    }
    if(!extra&&m.home)add(a.sell+' '+fmt(m.home),()=>sell(s));
    else if(s.university.mode==='study')line('Housing is managed on campus.');
    else{
     if(!extra&&m.housing==='rented')add(a.family,()=>move(s,0,true));
     a.tier.forEach((name,i)=>{const q=quote(s,i,extra);card(name);
      line((extra?'Potential rent '+fmt(rentalIncome(s,i))+'/month':a.rent+' '+fmt(rent(s,i)))+' · Price '+fmt(q.value));
      line(a.deposit+' '+fmt(q.deposit)+' · '+a.monthly+' '+fmt(q.monthly)+' · '+a.costs+' '+fmt(q.fees));
      if(extra){
       add('Mortgage · '+fmt(rounded(q.deposit+q.fees))+' upfront',()=>purchase(s,i,true));
       add('Pay in full · '+fmt(rounded(q.value+q.fees)),()=>purchase(s,i,true,true));
      }else{add(a.rent,()=>move(s,i));add(a.buy,()=>purchase(s,i))}
     });
    }break}
   case 'vehicles':
    if(m.vehicle)add(a.sellCar+' '+a.cars[m.vehicle]+' '+fmt(m.vehicleValue),()=>car(s,0));
    else a.cars.forEach((name,i)=>{if(!i)return;card(name);const price=carPrice(s,i),deposit=price*assets.carDeposit;
     line('Price '+fmt(price)+' · '+a.upkeep+' '+fmt(running(s,i)));add(a.cash,()=>car(s,i));
     if(!m.loans.bank.balance){line(a.deposit+' '+fmt(deposit)+' · '+a.monthly+' '+fmt(loan('bank',price-deposit).minimum));add(a.carLoan,()=>car(s,i,true))}});break;
   case 'investments':investments(s,panel,()=>{update(s);draw()});panel.querySelector('details')?.setAttribute('open','');break;
   case 'lifestyle':
    a.levels.forEach((name,i)=>add(name+' '+fmt(base(s)*finance.style.price[i]),()=>m.style=i));
    [a.hobby,a.luxury,a.charity,...a.destinations].forEach((name,i)=>{const cost=Math.round(base(s)*[finance.style.hobby,finance.style.luxury,finance.style.charity,...finance.style.trips][i]);add(name+' '+fmt(cost),()=>spend(s,name,cost))});break;
   case 'family':{
    card('Family');
    const names=new Set<string>();
    for(const v of s.people){
     const role=v.kin||(isSibling(v.id)?'Sibling':
      v.id==='mother'||v.id==='father'||v.id==='grandparent'?family[v.id].role:'');
     if(!role||names.has(v.name))continue;
     names.add(v.name);line([v.name,role,Math.round(v.closeness*100)+'%'].join(' · '));
    }
    careOptions(s,line,add);if(s.later.help)familyCard(s,line,add,()=>{});
    go('Visit a person','relationships');
    const relatives=knownRelatives(s.relations.partner);
    if(relatives.length){
     card('Extended family');
     for(const v of relatives)line([v.name,v.role,Math.round(v.bond*100)+'%'].join(' · '));
    }
    break}
   case 'classmates_colleagues':case 'social_hangout':{
    const names=new Set<string>();for(const v of s.people){
     if(k==='classmates_colleagues'&&!v.schoolSocial||names.has(v.name))continue;
     names.add(v.name);line(v.name+' · '+Math.round(v.closeness*100)+'%')
    }
    if(k==='classmates_colleagues'&&j)for(const v of j.staff)if(!names.has(v.name)){line(v.name+' · '+v.trait);names.add(v.name)}
    go('Visit a person',k==='classmates_colleagues'&&j?'career':'relationships');break}
   case 'friends':helpRows(s,add,line,false);friendsPanel(s,add,line);break;
   case 'children':childRows(s,panel,id=>exit(()=>child(id)));break;
   case 'family_tree':for(const v of tree(s))line(v.name+' · '+v.born+' · '+v.fact);break;
   case 'partner':{
    const p=s.relations.partner;if(!p||moments(s,add,line))break;
    line([p.name,p.age,r.stages[p.stage],...p.traits].join(' · '));familyPanel(s,add,line);
    if(p.stage==='met'||p.stage==='dating')add(r.more,()=>ask(s));
    for(const key of Object.keys(relations.effects) as Action[]){
     if(['date','together','plan'].includes(key)&&p.stage!=='married')continue;
     add(r.actions[key],()=>actTogether(s,key)).disabled=s.relations.acted===s.ageMonths
    }
    if(p.stage!=='married')add(r.end,()=>transition(s,'ended',r.apart));break
   }
   case 'dating':for(const route of Object.keys(relations.routes) as Route[])if(available(s,route))add(r.routes[route],()=>{meet(s,route);update(s);exit(actions.partners)});break;
   case 'retirement':laterOptions(s,line,add);break;
   case 'businesses':business(line,add);break;
   case 'career_guide':guidePanel(s,panel,line,add);break;
   case 'job_search':{
    near(s,line);
    const places=locations(s);
    add(jobs.where+' · '+places[s.work.city],()=>{s.work.city=(s.work.city+1)%places.length;s.work.marketMonth=-1});
    for(const role of listings(s)){
     const item=button(title(s,role)+' · '+jobMoney(s,pay(s,role))+' · '+role.hours+' hours a week',()=>{
      panel.replaceChildren(button('← Back',draw),element('h2','',row.title),element('p','',jobs.interview));
      jobs.answers.forEach((v,i)=>panel.append(button(v,()=>{
       if(s.work.job&&s.work.action!=='apply')act(s,'apply');
       interview(s,role,i);update(s);draw()
      })));
     });
     item.disabled=s.work.tried.includes(role.key)||!!j&&s.work.acted===s.ageMonths&&s.work.action!=='apply';panel.append(item);
    }}
    if(s.work.notice)line(s.work.notice);break;
   case 'job':if(j){line(jobTitle(s)+' · '+j.city);line(jobMoney(s,pay(s,byKey[j.key],j.rank,j.raise)));go('Manage job','career')}break;
   case 'skills':for(const [name,v] of Object.entries(s.skills))line(name.replaceAll('_',' ')+' · '+Math.round(v));break;
   case 'university':case 'higher_study':
    line(s.university.major||row.description(s));add('Study options',()=>{if(s.university.mode==='work'){s.university.mode='choice';update(s)}exit(actions.career)});break;
   case 'school':case 'quiz':
    line(jobTitle(s));if(s.child.school)for(const [subject,v] of Object.entries(s.child.school.levels))line(subject+' · '+Math.round(v*100)+'%');
    go(row.description(s),'career');break;
   case 'doctor':
    if(w.notice){line(w.notice);add(h.next,()=>w.notice='')}
    specialistOptions(s,line,add);
    for(const key of Object.keys(hc.actions) as (keyof typeof hc.actions)[]){
    if(key==='assess'&&(yearsAt(s.ageMonths)<hc.adult||s.mindProfileState==='supported'))continue;
    add(h[key]+' '+fmt(healthCost(s,key)),()=>healthAction(s,key)).disabled=w.acted===s.ageMonths
   }break;
   case 'habits':for(const key of habits)if(permitted(s,key)){const v=w[key];add((v.active||v.dependence?h.help:h.start)+h[key],()=>changeHabit(s,key)).disabled=v.last===s.ageMonths||v.quitting}break;
   case 'diet':add(h.food+' · '+h.diet[w.diet],()=>w.diet=(w.diet+1)%h.diet.length);break;
   case 'exercise':{const i=hc.exercise.filter(v=>s.planner.hours.exercise>=v).length-1;add(h.activity+' · '+h.exercise[i],()=>exercise(s,(i+1)%hc.exercise.length));break}
   case 'pets':{
    const p=s.extra.pet;
    if(!p){extra.types.forEach((v,i)=>add(extra.adopt+' · '+v,()=>adoptPet(s,i)));break}
    card(p.name+' · '+extra.types[p.type]);
    const duration=(months:number)=>{
     const y=yearsAt(months),m=months%life.monthsPerYear;
     return [y?y+(y===1?' year':' years'):'',m||!y?m+(m===1?' month':' months'):''].filter(Boolean).join(', ');
    };
    line('Age · '+duration(p.age));
    for(const [label,value] of [[extra.health,p.health],[extra.bond,p.bond]] as const){
     line(label+' · '+Math.round(value*life.points)+'%');
     const bar=document.createElement('progress');
     bar.max=1;bar.value=value;bar.ariaLabel=label;bar.style.width='100%';bar.style.accentColor='var(--accent)';
     target.append(bar);
    }
    const cared=p.last===s.ageMonths;
    line(p.last<0?'No care recorded yet':cared?'Last care · This month':'Last care · '+duration(s.ageMonths-p.last)+' ago');
    target=panel;
    if(p.lost){line(p.name+' '+extra.lost);break}
    line(cared?'Care complete. You can choose again next month.':'Choose one care activity this month.');
    const fee=wage(s)*finale.vet;
    extra.actions.forEach((v,i)=>{
     const vet=i===3;
     add(v+(vet?' · '+fmt(fee):''),()=>petAct(s,i)).disabled=cared||(vet&&s.cash<fee);
    });
    if(!cared&&s.cash<fee)line('You need '+fmt(fee-s.cash)+' more cash for the vet.');
    break}
   case 'parents':go('Choose a parent','parents');break;
   default:if(k.startsWith('hobby_')){const i=Object.keys(paths).filter(v=>v.startsWith('hobby_')).indexOf(k);line(row.description(s));add('Practice',()=>practice(s,i)).disabled=s.extra.practice===s.ageMonths}
   else for(const v of activities){
    const key=v.category==='Play'?v.group?'play_toys':'play_games':v.category==='Explore'?'trips':v.category==='Learn'?v.group||v.id==='hobby'?'practice':'study_focus':v.category.toLowerCase();
    if(k===key&&!activityLock(s,v))add(v.label,()=>exit(()=>perform(v)));
   }
  }
  if(panel.children.length===2)line('No actions available this month.');
 }
 draw();openDialog(panel);
}
