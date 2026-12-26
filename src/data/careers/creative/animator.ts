import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const animator:Profession={
 rules:{...professionRules.software,...jobRules.animator},
 skills:["Timing","Rigging","Character acting","Sequence direction"],
 paths:[{"name":"Performance","ranks":["Inbetweener","Junior animator","Animator","Character animator","Senior animator","Animation lead","Supervising animator"],"skill":2},{"name":"Direction","ranks":["Board assistant","Storyboard artist","Story artist","Board lead","Sequence supervisor","Episode director","Animation director"],"skill":3},{"name":"Technical","ranks":["Rig aide","Rig artist","Character rigger","Technical animator","Rigging lead","Technical supervisor","Technical director"],"skill":1}],
 "workplace":"Animation floor","boss":"Sequence director, expressive","clients":"Family film producers","rhythm":"Dailies followed by shot polish","culture":"Act it out first","peers":["Precise rigger","Energetic board artist","Dry editor","Inventive compositor"],"perk":"Motion reference studio access.","retirement":"Your pencil tests screen at graduation.","scene":"job",
 tasks:[
 ["Time a bounce","Space the drawings","curiosity","Weight returned.","The arc sang.","Impact landed."],
 ["Test a rig","Check joint limits","smarts","Elbows bent.","A seam vanished.","Feet stayed planted."],
 ["Act a pause","Explore silent reactions","happiness","Eyes shifted.","Tension rose.","The audience laughed."],
 ["Block a chase","Plan screen direction","charisma","Speed read.","Geography held.","A turn surprised."],
 ["Polish overlap","Offset secondary motion","energy","Hair settled.","Fabric swung.","Ears followed."],
 ["Build controls","Simplify facial posing","smarts","Smiles eased.","Blinks matched.","Brows relaxed."],
 ["Coach acting","Compare takes","reputation","Subtlety won.","Poses sharpened.","Emotion carried."],
 ["Cut an animatic","Review story rhythm","happiness","The beat landed.","Shots flowed.","Silence worked."]],
 events:[
 ["A walk cycle slides backwards.","Adjust foot timing","Capture reference footage"],
 ["A sleeve intersects the elbow.","Revise the pose","Book rig repairs"],
 ["A director loves an accidental blink.","Explore subtle beats","Record acting references"],
 ["A dialogue edit breaks lip timing.","Retime mouth shapes","Commission clean dialogue"],
 ["A crowd shot exceeds render capacity.","Simplify distant motion","Rent render time"],
 ["A storyboard reverses the chase direction.","Restage the cut","Order new boards"],
 ["A character loses balance in a jump.","Review weight shifts","Hire movement advice"],
 ["A rig update breaks approved poses.","Restore approved controls","Fund conversion support"],
 ["A joke reads too quickly in previews.","Hold the reaction","Screen alternate edits"],
 ["A finale needs matching motion across teams.","Share timing charts","Book joint dailies"],
 ["A producer cuts a connecting sequence.","Bridge with poses","Sponsor a short insert"],
 ["A feature pitch needs proof of emotional range.","Direct a silent test","Hire a performance coach"]]
};
