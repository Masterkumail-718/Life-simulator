import {later as c} from '../config';
const groups=[
 'An unexpected illness|A sudden infection|An unforeseen complication|A rare medical emergency|An unexpected heart emergency',
 'A road accident|A rail accident|A ferry accident|A bus accident|A cycling accident',
 'A swimming accident|An outdoor accident|A sports accident|An accident on a trail|An accident during travel',
 'A traffic collision|A motorcycle accident|A car accident|An accident while commuting|A boating accident',
 'A severe storm|A flood|An earthquake|An extreme heat event|A natural disaster',
 'A workplace accident|An accident on shift|An incident at work|An occupational emergency|An accident during a work journey',
 'Violence connected with illegal work|A dangerous encounter in criminal life|An incident linked to illegal activity|A conflict over illegal work|Violence during a criminal dispute',
 'A serious fall|Complications after a fall|An accident on the stairs|An unexpected health decline|An injury after a loss of balance'
];
export const sudden=groups.flatMap((row,i)=>row.split('|').map((text,j)=>({
 key:'sudden_'+i+'_'+j,text,min:i===4?0:i===7?c.senior:i>=5?c.ages[3]:c.ages[i],
 weight:c.weights[i],country:c.countries[i],job:c.jobWeights[i],required:i===5,illegal:i===6
})));
export const causeLines:Record<string,string>=Object.fromEntries(sudden.map(v=>[v.key,v.text]));
export const l={
 retire:'Retire',retired:'Retirement',forced:'Your health makes a regular job too demanding. You retire to make time for care.',pension:'Monthly pension',part:'Take part-time work',leave:'Stop part-time work',years:'Years worked',
 early:['Your first weekday without an alarm feels strange.','An old colleague calls to catch up.','You find a new rhythm for your mornings.','A year of retirement brings a new routine.'],
 final:'Your final months',last:['Take a last trip','Make peace with someone','Spend time with family'],closing:['One last journey gave you a memory to share.','You made room for forgiveness.','Your last weeks were filled with familiar voices.'],
 age:'A peaceful death in later life',illness:'Complications of a serious illness',cause:'Cause of death',care:'Family care',fee:'Monthly care cost',careOptions:['Care at home','Paid carer','Care home'],
 need:'needs help with daily life.',sick:'is unwell and could use some help.',help:'Offer support',later:'Check in later',visit:'makes a surprise visit.',shared:'A sibling offers to share the care.',alone:'A sibling cannot share the care this month.',guilt:'You miss having more time together.',memory:'In loving memory',died:'has died. You take a moment to remember them.',inherited:'Family inheritance',funeral:['Simple farewell','Family tradition','Large gathering'],
 grief:['A familiar song brings a memory back.','A friend sits with you in silence.','You find comfort in a small routine.'],back:'Continue',guardian:'Family guardian',ready:'Choose a care arrangement',retiree:'Part-time work',
};
const mid=[
 ['stress','A long week leaves you drained.|You turn down an extra shift.|A deadline disrupts your sleep.'],
 ['health','A check-up prompts a change of plans.|You book a follow-up appointment.|A friend reminds you about a screening.'],
 ['activity','You return to a favourite sport.|A neighbour joins your morning walk.|You take up gentle stretching.'],
 ['family','A family meal lifts your spirits.|A relative asks how you are coping.|An old classmate reaches out.'],
 ['rest','You set aside a quiet weekend.|A short break helps you reset.|You find a calmer bedtime routine.']
];
const elder=[
 ['fall','You stumble on a step.|A small fall slows you down.|A neighbour helps after a slip.'],
 ['hearing','You notice softer voices are harder to hear.|You ask people to speak clearly.|You try a hearing aid.'],
 ['grand','Grandchildren visit for lunch.|A grandchild asks about your childhood.|A grandchild shares a drawing.'],
 ['friend','An old friend passes away.|You attend a friend’s memorial.|A letter brings news of a friend’s death.'],
 ['retired','Friends plan a retirement party.|A colleague sends a retirement card.|You share a farewell meal with coworkers.'],
 ['move','You consider downsizing.|You sort boxes for a smaller home.|A smaller place nearby catches your eye.'],
 ['warning','A doctor suggests a follow-up.|A check-up leads to a new care plan.|You speak about a recent health concern.'],
 ['visit','An old neighbour visits unexpectedly.|A relative brings flowers.|Someone drops by with lunch.'],
 ['alone','A quiet evening feels lonely.|You miss your old circle.|You look through old address books.'],
 ['hobby','You discover pottery.|You join a local choir.|A sketchbook fills a rainy afternoon.'],
 ['memories','You begin writing your memories.|You label old family photographs.|You record a favourite story.'],
 ['peace','You make up with an old friend.|You accept a long-awaited apology.|You settle a family disagreement.'],
 ['trip','You take a last trip to the coast.|You revisit a favourite town.|You return to a former home.'],
 ['will','You make a will.|You organise your papers.|You review the family arrangements.'],
 ['quiet','You listen to birds in the garden.|You enjoy a quiet morning.|You watch the evening light change.']
];
export const moments=[mid,elder].flatMap((rows,i)=>rows.flatMap(([key,lines])=>lines.split('|').map(text=>({key,text,age:i?c.senior:c.mid}))));
