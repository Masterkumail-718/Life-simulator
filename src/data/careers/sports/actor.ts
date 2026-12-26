import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const actor:Profession={
 rules:{...professionRules.software,...jobRules.actor},
 skills:["Script reading","Voice projection","Characterisation","Ensemble direction"],
 paths:[{"name":"Stage","ranks":["Extra","Understudy","Ensemble actor","Supporting actor","Featured actor","Principal actor","Leading actor","Resident star"],"skill":2},{"name":"Company","ranks":["Cast member","Swing","Scene captain","Cast captain","Assistant director","Stage director","Company director","Artistic director"],"skill":3},{"name":"Voice","ranks":["Reader","Narrator","Voice actor","Character voice","Lead narrator","Voice coach","Voice director","Vocal principal"],"skill":1}],
 "workplace":"Repertory theatre","boss":"Director, experimental","clients":"Theatre audiences","rhythm":"Rehearsals before evening shows","culture":"Respect performance boundaries","peers":["Expressive understudy","Patient dresser","Sharp prompter","Inventive stagehand"],"perk":"Complimentary preview tickets.","retirement":"Your costumes return for a retrospective.","scene":"job",
 tasks:[
 ["Read sides","Find scene objectives","curiosity","Motives surfaced.","Pauses grew.","Intent sharpened."],
 ["Project lines","Reach distant seats","smarts","Words carried.","Clarity rose.","Breath settled."],
 ["Build character","Explore physical habits","happiness","A walk emerged.","Eyes changed.","History showed."],
 ["Rehearse scenes","Coordinate partner cues","charisma","Entrances clicked.","Timing held.","Energy lifted."],
 ["Memorise lines","Review cue words","energy","Pages stuck.","Prompts faded.","Confidence rose."],
 ["Record monologues","Compare vocal choices","smarts","Tone warmed.","Range grew.","Diction cleared."],
 ["Play opening night","Commit to the role","reputation","Applause thundered.","Silence held.","Reviews glowed."],
 ["Lead rehearsals","Support ensemble choices","happiness","Trust grew.","Ideas flowed.","Scenes connected."]],
 events:[
 ["An audition moves forward unexpectedly.","Choose familiar material","Hire a rehearsal reader"],
 ["A costume restricts movement.","Notify wardrobe","Arrange alterations"],
 ["An understudy receives a standing ovation.","Celebrate together","Host a cast supper"],
 ["A script revision changes your entrance.","Relearn cues","Book rehearsal space"],
 ["A scene exceeds agreed boundaries.","Request a scene review","Hire a performance coordinator"],
 ["A microphone fails before curtain.","Report to sound crew","Rent a backup microphone"],
 ["A director requests a different accent.","Discuss authentic choices","Hire dialect coaching"],
 ["A touring production overlaps auditions.","Arrange recorded readings","Fund studio capture"],
 ["A lead falls ill before matinee.","Support understudy rehearsal","Book a qualified swing"],
 ["A critic misinterprets a character choice.","Discuss with cast","Arrange press guidance"],
 ["A film offer conflicts with theatre dates.","Negotiate availability","Hire representation"],
 ["A theatre invites your directorial debut.","Develop a reading","Produce a workshop"]]
};
