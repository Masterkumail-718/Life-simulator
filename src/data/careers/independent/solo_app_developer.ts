import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const solo_app_developer:Profession={
 rules:{...professionRules.software,...jobRules.solo_app_developer},
 skills:["User research","Mobile testing","Product design","App publishing"],
 paths:[{"name":"Products","ranks":["Prototype maker","Indie coder","App developer","Product builder","Product designer","Product lead","Studio founder"],"skill":2},{"name":"Publishing","ranks":["Beta publisher","App publisher","Store operator","App seller","Portfolio owner","Publishing lead","Publishing partner"],"skill":3},{"name":"Quality","ranks":["Device tester","Mobile tester","App reviewer","Accessibility tester","Quality lead","Mobile specialist","Quality consultant"],"skill":1}],
 "workplace":"Solo development nook","boss":"Launch mentor, candid","clients":"Independent app users","rhythm":"Focused builds between support replies","culture":"Release small improvements","peers":["Curious tester","Visual partner","Sharp reviewer","Patient support volunteer"],"perk":"Ownership of your side projects.","retirement":"Your first utility becomes a community project.","scene":"job",
 tasks:[
 ["Interview users","Trace daily frustrations","curiosity","Needs surfaced.","Ideas shrank.","Purpose clarified."],
 ["Test devices","Compare screen sizes","smarts","Buttons fit.","A gap appeared.","Layouts adapted."],
 ["Prototype onboarding","Reduce first steps","happiness","Users finished.","Confusion eased.","Retention grew."],
 ["Prepare release","Check listing claims","charisma","Review passed.","Screens matched.","Downloads rose."],
 ["Read support mail","Group user requests","energy","Priorities emerged.","Users replied.","Bugs surfaced."],
 ["Check offline mode","Try interrupted journeys","smarts","Drafts survived.","Progress held.","Sync resumed."],
 ["Simplify navigation","Observe feature discovery","reputation","Taps fell.","Menus cleared.","Features surfaced."],
 ["Price upgrades","Compare user value","happiness","Sales grew.","Refunds fell.","Revenue held."]],
 events:[
 ["A small screen hides the save button.","Reflow controls","Rent test devices"],
 ["A beta user misunderstands permissions.","Explain data use","Commission privacy review"],
 ["An educator requests classroom licences.","Design group access","Fund school trials"],
 ["A store review questions screenshots.","Refresh listing images","Commission store artwork"],
 ["An offline edit creates conflicting drafts.","Design merge choices","Hire quality support"],
 ["An update slows older phones.","Profile startup work","Rent legacy hardware"],
 ["Users request screen reader support.","Improve accessible labels","Hire accessibility testers"],
 ["A subscription trial causes confusion.","Clarify renewal terms","Fund billing review"],
 ["A featured listing increases support demand.","Publish common answers","Hire support assistance"],
 ["A library update changes familiar controls.","Review migration options","Book compatibility testing"],
 ["A competing app offers export integration.","Discuss open formats","Commission interoperability testing"],
 ["A publisher wants full ownership.","Review independence goals","Seek acquisition counsel"]]
};
