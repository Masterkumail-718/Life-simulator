import {profile} from './enterprise';
import {ex} from './expansion';
import {growthRules as g,storyRules as c} from '../config';
const scopes=['site managers','regional directors','national executives','international partners','board members','family council members'];
const conflicts=['disagree over a takeover offer','question a tax filing','warn of a global supply shock','request urgent pay talks to avoid a strike','challenge an expense claim','report a misleading advert','dispute succession plans','seek a recall','question a family appointment','ask for a legal review'];
export const shared=scopes.flatMap((who,i)=>conflicts.map(issue=>({stage:g.multi+i,text:who+' '+issue})));
export const stories={task:'Monthly decision',path:'Growth path',choose:'Choose',defer:'Defer',impact:'Delays threaten customer confidence.',answers:['Hire outside help','Arrange a team review','Investigate personally'],time:'hours',resolved:'Resolved',review:'Review',approved:'Completed',problem:'reported that',variants:['during a trial','on a busy shift','during a quality check','after a customer call'],supported:'Supported projects',roles:['Staff','Supplier','Customer','Inspector']};
export function content(id:number){
 const {items,inputs,tools,rules,roles,paths,issues}=profile(id);
 return {paths,projects:ex.types.filter((_,i)=>i!==2||items.length>1),tasks:[
 'Test demand for '+items[0],'Launch '+items[1],'Negotiate for '+inputs[0],'Upgrade '+tools[0],
 'Standardise '+items[2],'Set up regional '+inputs[1]+' purchasing','Train a national '+roles[0]+' team',
 'Adapt '+rules[0]+' for a foreign market','Present margins for '+items[0],'Teach the next generation about '+tools[1]],
 events:Array.from({length:c.eventCount},(_,i)=>({stage:Math.floor(i*g.dynasty/c.eventCount)+1,text:issues[i%issues.length]+' '+stories.variants[Math.floor(i/issues.length)]}))};
}
