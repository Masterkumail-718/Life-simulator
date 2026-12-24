import {expect,it} from 'vitest';
import {createLife} from '../src/life';
import {Lives} from '../src/lives';
import {task04} from '../src/config';

it('opens the menu with a removed job and protects unreadable neighbours',()=>{
 const data=new Map<string,string>();
 const storage=()=>({getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v),removeItem:(k:string)=>data.delete(k)});
 const lives=new Lives(storage);
 const s=createLife(400,false);s.ageMonths=247;
 const broken=lives.create(s)!,old=lives.create(s)!;
 const key=task04.saves.prefix+broken.id;
 const original=JSON.stringify({...s,work:{...s.work,list:null}});
 data.set(key,original);
 data.set(task04.saves.prefix+old.id,JSON.stringify({...s,work:{...s.work,job:{key:'removed-role'}}}));
 const reopened=new Lives(storage);
 expect(reopened.unavailableCount).toBe(1);
 expect(reopened.load(old.id)?.ageMonths).toBe(247);
 expect(reopened.load(old.id)?.work.job).toBeNull();
 expect(reopened.create(createLife(401,false))?.id).not.toBe(broken.id);
 expect(data.get(key)).toBe(original);
 expect(new Lives(storage).unavailableCount).toBe(1);
});

import {fitSchedule,createPlanner,withFixedBlocks,plannerTotal} from '../src/sim/planner';
it('fits fractional and overlapping commitments into a day without removing activities',()=>{
 const blocks=[8,6,1.6,3].map((hours,i)=>({id:String(i),hours,label:String(i),locked:true as const}));
 const plan=withFixedBlocks(createPlanner(20),fitSchedule(blocks));
 expect(plannerTotal(plan)).toBe(24);
 expect(plan.fixedBlocks.every(b=>b.hours>0)).toBe(true);
 expect(fitSchedule(plan.fixedBlocks)).toEqual(plan.fixedBlocks);
});
