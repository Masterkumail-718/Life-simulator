import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const comedian:Profession={
 rules:{...professionRules.software,...jobRules.comedian},
 skills:["Comic observation","Improvisation","Set construction","Show hosting"],
 paths:[{"name":"Standup","ranks":["Open mic comic","Opener","Feature comic","Headliner","Touring comic"],"skill":2},{"name":"Hosting","ranks":["Warmup act","Club host","Show runner","Comedy producer","Club owner"],"skill":3},{"name":"Improv","ranks":["Improv student","Player","Troupe regular","Troupe captain","Improv director"],"skill":1}],
 "workplace":"Comedy cellar","boss":"Booker, dry","clients":"Comedy crowds","rhythm":"Afternoon writing and late shows","culture":"Laugh with people","peers":["Quick opener","Deadpan host","Bold improviser","Patient sound operator"],"perk":"Guest spots at open mics.","retirement":"Your favourite stool stays backstage.","scene":"job",
 tasks:[
 ["Collect premises","Notice everyday absurdity","curiosity","A bus inspired.","Irony surfaced.","A phrase clicked."],
 ["Take suggestions","React to audience prompts","smarts","Laughter erupted.","Scenes twisted.","Partners shone."],
 ["Build callbacks","Reconnect earlier ideas","happiness","The payoff landed.","Memories sparked.","Cheers grew."],
 ["Introduce acts","Warm the room","charisma","Nerves eased.","Names stuck.","Crowds settled."],
 ["Trim setups","Remove stray words","energy","Punchlines hit.","Pauses worked.","Timing improved."],
 ["Play characters","Invent contrasting voices","smarts","Accents shifted.","Faces lit.","Scenes grew."],
 ["Test closers","Compare final laughs","reputation","Cheers peaked.","Tickets sold.","Fans returned."],
 ["Book showcases","Balance comic styles","happiness","Acts blended.","Seats filled.","Reviews rose."]],
 events:[
 ["An open mic cuts your slot.","Choose shorter bits","Book another stage"],
 ["A joke falls flat in rehearsal.","Rewrite the premise","Hire a script reader"],
 ["A crowd requests a returning character.","Revive the voice","Order a prop"],
 ["A loud table distracts the opener.","Reset room attention","Arrange venue assistance"],
 ["A punchline unintentionally hurts a guest.","Acknowledge the impact","Seek sensitivity feedback"],
 ["A comedy night loses its host.","Cover introductions","Hire a guest host"],
 ["A routine resembles another comic's material.","Retire the bit","Commission originality review"],
 ["A festival requests family-friendly comedy.","Develop clean material","Run a preview matinee"],
 ["A club closes before your showcase.","Invite partner venues","Rent a small hall"],
 ["A viral clip lacks context.","Publish clarification","Arrange interview coaching"],
 ["A tour adds three consecutive nights.","Protect vocal rest","Book supporting comics"],
 ["A broadcaster requests a comedy special.","Outline a fresh hour","Record a pilot show"]]
};
