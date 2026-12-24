import type {Save} from '../life';
import {format,rounded,transfer} from '../money';

export function withdrawalAmount(balance:number,percent:number){
 return percent===100 ? balance : rounded(balance*percent/100);
}

export function withdrawalPicker(s:Save,add:(label:string,fn:()=>void)=>HTMLButtonElement){
 const balance=s.money.savings;
 const label=document.createElement('label');
 const select=document.createElement('select');
 for(let i=1;i<=100;i++)select.add(new Option(i===100?'100% (all)':i+'%',String(i)));
 select.value='10';
 select.style.cssText='font:inherit;padding:.5em;border-radius:.5em';
 label.append('Percentage of savings ',select);
 const amount=()=>withdrawalAmount(balance,Number(select.value));
 const confirm=add('Withdraw',()=>transfer(s,-amount()));
 confirm.before(label);
 function preview(){
  confirm.textContent='Withdraw '+format(s,amount());
  confirm.disabled=amount()<=0;
 }
 select.onchange=preview;
 preview();
}
