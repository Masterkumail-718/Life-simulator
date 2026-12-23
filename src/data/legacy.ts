import {legacy as c} from '../config';
export const estates:Record<string,{tax:number,spouse:number,home:boolean}>={
 default:{tax:c.tax,spouse:c.spouse,home:true},GB:{tax:c.sampleTax,spouse:c.spouse,home:true},JP:{tax:c.sampleTax,spouse:c.spouse,home:false}
};
import {causeLines,l} from './later';
import {conditions} from './conditions';
const causes:Record<string,string>={...causeLines,test:'A peaceful passing',illness:l.illness,age:l.age};
for(const v of conditions)causes['condition_'+v.key]=l.illness+' · '+v.name;
export const z={
 end:'End life',title:'Remembering',cause:causes,
 openings:['Those closest to you gather to remember.','Your story comes to a quiet close.','The people you loved share memories.'],
 closings:['Your stories will be told again.','A familiar kindness carries on.','Small moments become lasting memories.'],
 events:['The will is read in a quiet room.','Two relatives disagree about the estate and take time to listen.','A child keeps a photograph close.','An unexpected gift is found among the letters.','A forgotten debt appears in the papers.','A stranger at the funeral recalls an act of kindness.','An old friend sends a handwritten letter.','A neighbour brings a meal to the family.','A favourite song brings everyone together.','The family shares stories over tea.','A box of childhood drawings is passed around.','Someone plants a tree in your memory.'],
 heirs:'Continue as an heir',review:'End and review',newLife:'Start a new life',unlock:'Unlock more generations',stub:'More generations are part of a future upgrade.',back:'Back',tree:'Family tree',generation:'Generation',
 time:'Timeline',stats:'Life in numbers',people:'Relationships over the years',final:'Final chapter',peak:'Peak net worth',rank:'Career peak',size:'Family size',health:'Final health',age:'Age',home:'Family home',estate:'Net estate',tax:'Inheritance tax',funeral:'Funeral costs',spouse:'Spouse',child:'Child',sibling:'Sibling',relative:'Relative',guardian:'Guardian',carer:'Family carer',parents:'Surviving parent',grand:'Grandchild',inherited:'Inherited',living:'present',birth:'Born',empty:'A quiet life',friend:'Closest friends',partner:'Partner',children:'Children',none:'None',next:'Continue',school:'School',work:'First job',degree:'Graduation',loss:'Loss',move:'Move',wedding:'Wedding',heir:'Family legacy',welcome:'You carry the family story forward.',cash:'Cash share',spouseShare:'Spouse’s share',unclaimed:'Remaining estate',job:'Career',education:'Education',left:'Left home',
};
export const tags:Record<string,string>={school:z.school,degree:z.degree,exam:z.degree,job:z.work,wedding:z.wedding,birth:z.birth,loss:z.loss,divorce:z.loss,housing:z.move,property:z.move,legacy:z.heir};
