import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const game_designer:Profession={
 rules:{...professionRules.software,...jobRules.game_designer},
 skills:["Playtesting","Level layout","Systems balancing","Creative production"],
 paths:[{"name":"Systems","ranks":["Design assistant","Mechanics designer","Systems designer","Balance lead","Systems director"],"skill":2},{"name":"Production","ranks":["Prototype aide","Feature designer","Game lead","Creative producer","Studio director"],"skill":3},{"name":"Worlds","ranks":["Layout trainee","Level designer","World designer","Level lead","World director"],"skill":1}],
 "workplace":"Game workshop","boss":"Design director, playful","clients":"Cooperative game players","rhythm":"Prototype mornings and daily playtests","culture":"Watch players before explaining","peers":["Curious tester","Inventive programmer","Bold environment artist","Realistic producer"],"perk":"A shelf of experimental tabletop games.","retirement":"Fans organise one last community tournament.","scene":"job",
 tasks:[
 ["Observe newcomers","Note first moves","curiosity","A rule confused.","Players explored.","A shortcut appeared."],
 ["Block a level","Test sightlines","smarts","The exit beckoned.","Paths connected.","Scale improved."],
 ["Balance rewards","Compare player choices","happiness","Tradeoffs emerged.","Grinding eased.","Variety grew."],
 ["Scope a feature","Estimate playable slices","charisma","The team agreed.","Testing started.","Scope shrank."],
 ["Watch cooperation","Track shared decisions","energy","Friends collaborated.","Roles rotated.","Quiet players joined."],
 ["Tune checkpoints","Review retry distances","smarts","Retries quickened.","Frustration dropped.","Pacing held."],
 ["Revise progression","Model late unlocks","reputation","Builds diversified.","Goals returned.","Rewards mattered."],
 ["Guide a milestone","Review complete play","happiness","The demo clicked.","Teams aligned.","Players returned."]],
 events:[
 ["New players miss the first interaction.","Improve visual cues","Book beginner tests"],
 ["A shortcut skips the tutorial.","Move the lesson","Commission a hint animation"],
 ["Friends invent an unexpected team strategy.","Explore the mechanic","Host a playtest night"],
 ["A reward overwhelms all other choices.","Adjust tradeoffs","Run balance testing"],
 ["A puzzle relies on colour alone.","Add shape clues","Book inclusive testing"],
 ["A checkpoint resets shared progress.","Revise save rules","Fund regression coverage"],
 ["A prototype feels slow with two players.","Adjust turn length","Recruit more pairs"],
 ["A level traps players behind scenery.","Rework boundaries","Reserve testing devices"],
 ["A showcase needs a shorter playable build.","Design a demo route","Rent demo stations"],
 ["An update makes old strategies obsolete.","Preserve alternate builds","Survey veteran players"],
 ["A release milestone threatens accessibility features.","Cut optional scope","Fund extra development"],
 ["A sequel pitch divides the design team.","Prototype both directions","Sponsor concept testing"]]
};
