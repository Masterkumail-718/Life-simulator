import type {Firm} from './business';
import {b} from './data/businessTypes';
import {op} from './data/enterprise';
import {growthText as x} from './data/businessStages';
import {life,leisure} from './config';
import {tile} from './ui/icons';
import {rounded} from './money';
export function metrics(f:Firm,personal:number){
 return {[b.money]:f.cash,[x.wallet]:personal,[x.stage]:f.stage,[b.level]:f.size,[b.debt]:f.bank.balance,[b.rep]:f.rep*life.points,[b.stock]:f.supply*life.points,[b.share]:f.stake*life.points,[op.condition]:f.equipment*life.points,[b.team]:f.staff.length,[b.systems]:f.systems,[op.products]:f.items.length,[x.complexity]:f.complexity,[x.progress]:f.stageProgress,[x.skill]:f.staff.reduce((n,w)=>n+w.skill,0)*life.points};
}
export function results(panel:HTMLElement,before:Record<string,number>,after:Record<string,number>){
 const box=document.createElement('button');box.className='activity-result';
 for(const [key,val] of Object.entries(after)){
  const delta=rounded(val-before[key]);if(!delta)continue;
  const chip=document.createElement('span');chip.className=delta>0?'gain':'loss';
  chip.append(tile('businesses'),(delta>0?'↑ ':'↓ ')+key+' '+(delta>0?'+':'')+delta);
  box.append(chip);
 }
 if(!box.childElementCount)return;
 panel.querySelector('.activity-result')?.remove();panel.append(box);
 box.onclick=()=>box.remove();setTimeout(()=>box.remove(),leisure.duration);
}
