import { button, dialog, element, openDialog } from './screens';
import { type Save, yearsAt } from './life';
import { teens as c, life, clamp } from './config';
import { schoolCopy as x, displayGrade } from './data/subjects';
import { prepare, courseList, template, enrol, skip, schedule, questions, available, startRound, answer, exam } from './teen';
import { buildBond } from './campus';

export function teenPanel(ui:HTMLElement,initial:Save,commit:(s:Save)=>void,done:()=>void,campus?:()=>void){
 const panel=dialog(ui,x.title,'teen-sheet');
 let s=structuredClone(initial),exit=done;
 prepare(s);commit(s);
 panel.addEventListener('cancel',e=>e.preventDefault());
 panel.addEventListener('close',()=>exit());
 const line=(v:string)=>element('p','',v);
 function draw(){
  const t=s.teen,g=c.grade,scale=template(s).gradingScale;
  const scroll=panel.scrollTop;
  const act=(label:string,fn:()=>void,active=false)=>{
   const b=button(label,()=>{fn();commit(s);draw()},active?'button':'quiet-button');
   return b;
  };
  const close=(label:string)=>button(label,()=>panel.close());
  panel.replaceChildren(element('h2','',x.title));
  if(t.notice){panel.append(line(t.notice),act(x.continue,()=>t.notice='',true));return}
  if(yearsAt(s.ageMonths)>=c.final){
   panel.append(line(template(s).finalExams.at(-1)!.name));
   if(t.dropped)panel.append(line(x.noExam),act(x.return,()=>{enrol(s);exam(s)}));
   else {
    panel.append(line(x.result+' · '+displayGrade(t.score,scale)),line(x.tiers[t.eligibility-1]));
    if(t.score<c.exam.pass)panel.append(line(x.failed),act(x.retry,()=>exam(s)));
   }
   panel.append(close(x.continue));return;
  }
  const item=questions.find(v=>v.id===t.round[0]);
  if(item){
   panel.append(line(x.quiz+' · '+(c.quiz.size-t.round.length+1)+' / '+c.quiz.size),line(item.prompt));
   if(t.answer<0)item.options.forEach((option,i)=>panel.append(act(option,()=>answer(s,i))));
   else panel.append(line(t.answer===item.correctIndex?x.right:x.wrong),line(item.explanation),
     act(t.round.length===1?x.finish:x.next,()=>{t.round.shift();t.answer=-1},true));
   panel.scrollTop=0;return;
  }
  panel.append(close(x.back));
  if(t.dropped){panel.append(act(x.return,()=>enrol(s)));return}
  if(campus)panel.append(button(x.campus,()=>{exit=campus;panel.close()},'quiet-button'));
  panel.append(line(x.attendance+' · '+t.attendance+'%'),act(x.homework+' · '+(t.homework?x.on:x.off)+' · '+g.homeworkHours+'h',()=>{t.homework=!t.homework;schedule(s)},t.homework));
  if(available(s).length>=c.quiz.size)panel.append(act(x.quiz,()=>startRound(s),true));
  courseList(s).forEach(({name},i)=>{
   const teacher=t.teachers[i],focus=t.focus.includes(i);
   const card=element('section','teen-course'),meter=element('progress','');
   meter.max=life.points;meter.value=t.grades[i];meter.ariaLabel=name;
   const pick=act(focus?x.focused:x.focus,()=>{t.focus=focus?t.focus.filter(v=>v!==i):[...t.focus,i]},focus);
   pick.disabled=!focus&&t.focus.length>=g.maxFocus;
   const talk=act(x.talk,()=>{
    teacher.bond=buildBond(teacher.bond,g.talk);teacher.last=s.ageMonths;s.stats.energy=clamp(s.stats.energy-g.talkCost);
   });
   talk.disabled=teacher.last===s.ageMonths||s.stats.energy<g.talkCost;
   card.append(element('strong','',name+' · '+displayGrade(t.grades[i],scale)+' '+x.arrows[t.trend[i]+1]),meter,
    line(teacher.name+' · '+x.traits[teacher.trait]+' · '+x.bond+' '+Math.round(teacher.bond*life.points)+'%'),pick,talk);
   panel.append(card);
  });
  if(t.report.length){
   panel.append(element('h2','',x.report+' · '+t.term));
   t.report.forEach((v,i)=>panel.append(line(courseList(s)[i].name+' · '+displayGrade(v,scale)+' · '+t.teachers[i].name+' — '+x.voices[t.teachers[i].trait][v>=g.reportGood?0:v>=g.reportFair?1:2])));
  }
  if(t.skipped!==s.ageMonths)panel.append(act(x.skip,()=>skip(s)));
  panel.append(act(x.drop,()=>enrol(s)),close(x.back));
  panel.scrollTop=scroll;
 }
 draw();openDialog(panel);
}
