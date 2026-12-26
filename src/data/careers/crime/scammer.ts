import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const scammer:Profession={
 rules:{...professionRules.software,...jobRules.scammer},
 skills:["False promises","Trust damage","Consumer redress","Ring politics"],
 paths:[{"name":"Redress","ranks":["Reluctant caller","Apologetic seller","Refund aide","Claims witness","Consumer volunteer","Awareness speaker","Redress advocate"],"skill":2},{"name":"Ring","ranks":["New caller","Pitch recruit","Regular scammer","Ring favourite","Senior insider","Figurehead","Disgraced leader"],"skill":3},{"name":"Trust","ranks":["Unknown seller","Smooth talker","Questioned seller","Reported seller","Public suspect","Hearing witness","Cautionary example"],"skill":1}],
 "workplace":"Dubious sales office","boss":"Pitch boss, evasive","clients":"Misled consumers","rhythm":"Complaints punctuate empty promises","culture":"Praise disappears when claims arrive","peers":["Smug rival","Doubtful caller","Angry customer","Disillusioned partner"],"perk":"An invitation to tell the truth publicly.","retirement":"Your testimony helps a consumer group.","scene":"job",
 tasks:[
 ["Retract claims","Correct a false promise","curiosity","A bill stopped.","Relief came.","A record changed."],
 ["Read complaints","Consider the harm","smarts","A story hurt.","Blame shifted.","Doubts grew."],
 ["Offer refunds","Acknowledge overcharges","happiness","Cash returned.","Anger eased.","A claim closed."],
 ["Confront the boss","Question dishonest orders","charisma","Excuses crumbled.","Colleagues listened.","Pressure broke."],
 ["Refuse exaggeration","State real limits","energy","Silence followed.","Trust stirred.","A sale stopped."],
 ["Admit deception","Speak to relatives","smarts","Secrets ended.","Concern softened.","Help arrived."],
 ["Attend redress talks","Review consumer losses","reputation","Priorities formed.","Voices mattered.","Terms settled."],
 ["Leave the pitch room","Reject group status","happiness","Pride faded.","Calls ended.","Peace returned."]],
 events:[
 ["A promised prize never arrives.","Admit the falsehood","Reimburse the fee"],
 ["A caller recognises your voice.","Acknowledge the complaint","Arrange representation"],
 ["A consumer group offers a confidential meeting.","Attend the discussion","Fund travel"],
 ["A rival boasts about misleading families.","Reject the boast","Support a refund fund"],
 ["A pensioner reports losing essential savings.","Direct them to redress","Return the payment"],
 ["A complaint threatens your sales role.","Withdraw false claims","Seek consumer law advice"],
 ["The boss demands another empty assurance.","Refuse to participate","Arrange exit coaching"],
 ["A class of consumers requests compensation.","Acknowledge their claims","Pay into restitution"],
 ["An interview exposes the harm of bogus promises.","Respond candidly","Fund consumer education"],
 ["A hearing examines misleading guarantees.","Provide accurate evidence","Hire hearing support"],
 ["Former callers ask you to defend the ring.","Reject their request","Arrange independent advice"],
 ["A regulator asks for testimony about the pitch room.","Prepare truthful testimony","Retain counsel"]]
};
