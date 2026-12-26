import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const marketing_manager:Profession={
 rules:{...professionRules.software,...jobRules.marketing_manager},
 skills:["Audience research","Campaign measurement","Brand positioning","Launch coordination"],
 paths:[{"name":"Brand","ranks":["Brand coordinator","Brand executive","Assistant brand manager","Brand manager","Senior brand manager","Portfolio head","Brand director","Chief marketer"],"skill":2},{"name":"Launch","ranks":["Campaign aide","Campaign executive","Launch coordinator","Campaign manager","Launch lead","Programme head","Launch director","Commercial chief"],"skill":3},{"name":"Growth","ranks":["Media assistant","Media analyst","Growth specialist","Growth manager","Performance lead","Acquisition head","Growth director","Growth chief"],"skill":1}],
 "workplace":"Campaign studio","boss":"Commercial director, impatient","clients":"Consumer brands","rhythm":"Creative pitches and weekly results","culture":"Test claims before publication","peers":["Playful copywriter","Demanding buyer","Visual stylist","Curious researcher"],"perk":"Preview seasonal collections.","retirement":"Your launch sketches hang in the studio.","scene":"job",
 tasks:[
 ["Interview buyers","Explore purchase motives","curiosity","Price mattered.","Packaging stood out.","Convenience won."],
 ["Compare channels","Measure qualified responses","smarts","Mail surprised.","Search improved.","Waste surfaced."],
 ["Write positioning","Define a product promise","happiness","The line resonated.","Buyers understood.","A niche emerged."],
 ["Build a calendar","Align creative deadlines","charisma","Assets arrived.","Retailers agreed.","The date held."],
 ["Read reviews","Identify unmet needs","energy","A colour trended.","Sizes confused.","Loyalty surfaced."],
 ["Test headlines","Compare reader response","smarts","Short copy won.","Questions attracted.","Clarity improved."],
 ["Lead a refresh","Preserve familiar cues","reputation","Recognition held.","The shelf popped.","Old buyers returned."],
 ["Coordinate rollout","Synchronise regional teams","happiness","Stores launched together.","Press arrived.","Stock matched demand."]],
 events:[
 ["A survey attracts only loyal buyers.","Broaden recruitment","Buy a balanced panel"],
 ["A poster shows outdated packaging.","Withdraw the artwork","Order fresh photography"],
 ["A local shop offers prominent window space.","Design a display","Hire a stylist"],
 ["A campaign claim lacks supporting evidence.","Rewrite the promise","Commission substantiation"],
 ["A mailout reaches uninterested subscribers.","Review consent lists","Buy preference tools"],
 ["A product delay threatens booked advertising.","Negotiate new dates","Reserve substitute placements"],
 ["A translation turns a slogan awkward.","Consult local colleagues","Hire a native copywriter"],
 ["A launch video lacks captions.","Prepare a transcript","Commission captions"],
 ["A competitor adopts similar colours.","Emphasise distinctive shapes","Test new packaging"],
 ["A trial generates clicks without purchases.","Review customer journeys","Fund usability sessions"],
 ["A regional team rejects central branding.","Host a creative review","Sponsor local concepts"],
 ["A national launch competes with a recall announcement.","Pause promotions","Fund replacement media"]]
};
