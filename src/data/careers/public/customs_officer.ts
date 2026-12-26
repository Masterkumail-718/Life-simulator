import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const customs_officer:Profession={
 rules:{...professionRules.software,...jobRules.customs_officer},
 skills:["Declaration review","Traveller assistance","Tariff classification","Port coordination"],
 paths:[{"name":"Cargo","ranks":["Cargo assistant","Customs officer","Classification officer","Tariff specialist","Senior examiner","Tariff chief"],"skill":2},{"name":"Ports","ranks":["Watch trainee","Inspection officer","Watch leader","Terminal supervisor","Port manager","Port director"],"skill":3},{"name":"Passenger","ranks":["Passenger aide","Passenger officer","Liaison officer","Traveller supervisor","Passenger manager","Service commissioner"],"skill":1}],
 "workplace":"Border terminal","boss":"Watch chief, composed","clients":"Travellers and cargo agents","rhythm":"Rotating watches around arrivals","culture":"Apply rules consistently","peers":["Attentive inspector","Patient interpreter","Brisk freight clerk","Reserved supervisor"],"perk":"Rotations between land and sea terminals.","retirement":"Your port service medal sits beside voyage charts.","scene":"job",
 tasks:[
 ["Review manifests","Compare declared quantities","curiosity","Figures agreed.","An error surfaced.","Records cleared."],
 ["Explain declarations","Guide arriving families","smarts","Forms improved.","Queues eased.","Confusion faded."],
 ["Classify goods","Review product descriptions","happiness","A category matched.","Guidance helped.","Rates clarified."],
 ["Plan arrivals","Align passenger desks","charisma","Lines shortened.","Breaks held.","Crowds dispersed."],
 ["Read certificates","Check validity dates","energy","Dates matched.","A renewal surfaced.","Approvals aligned."],
 ["Assist visitors","Provide accessible directions","smarts","Visitors relaxed.","Routes cleared.","Families reunited."],
 ["Review tariff appeals","Document classification reasons","reputation","Evidence clarified.","Decisions stood.","Errors reversed."],
 ["Coordinate terminals","Share staffing forecasts","happiness","Coverage improved.","Delays fell.","Teams connected."]],
 events:[
 ["A traveller needs declaration help in another language.","Use translated guidance","Call an interpreter"],
 ["A manifest lists inconsistent units.","Request clarification","Arrange document review"],
 ["A ferry operator offers better arrival estimates.","Coordinate timetables","Fund shared displays"],
 ["A passenger queue lacks accessible seating.","Prioritise assistance","Hire additional seating"],
 ["A shipment certificate expires in transit.","Seek official guidance","Arrange authorised verification"],
 ["A tariff notice uses ambiguous product wording.","Request a ruling","Commission technical classification"],
 ["A delayed sailing overlaps another arrival.","Reallocate counters","Arrange relief officers"],
 ["A traveller requests private assistance.","Arrange discreet support","Reserve a quiet suite"],
 ["A port upgrade interrupts declaration processing.","Activate continuity procedures","Hire approved terminals"],
 ["A trade group disputes classification consistency.","Review comparable decisions","Fund independent assessment"],
 ["A seasonal surge overwhelms passenger guidance.","Coordinate information desks","Commission multilingual signage"],
 ["Two ports need a unified service policy.","Draft shared standards","Convene a regional workshop"]]
};
