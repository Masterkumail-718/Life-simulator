import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const photographer:Profession={
 rules:{...professionRules.software,...jobRules.photographer},
 skills:["Exposure","Printmaking","Documentary framing","Picture editing"],
 paths:[{"name":"Documentary","ranks":["Photo assistant","Staff photographer","Documentarian","Senior photographer","Photo correspondent","Chief photographer"],"skill":2},{"name":"Editorial","ranks":["Picture aide","Image researcher","Picture editor","Desk lead","Managing editor","Photography director"],"skill":3},{"name":"Prints","ranks":["Darkroom aide","Print technician","Fine printer","Exhibition printer","Print curator","Gallery director"],"skill":1}],
 "workplace":"Magazine darkroom","boss":"Photo editor, observant","clients":"Magazine readers","rhythm":"Dawn assignments and contact sheets","culture":"Respect subjects and captions","peers":["Quiet retoucher","Curious reporter","Swift assistant","Exact archivist"],"perk":"Darkroom access for personal projects.","retirement":"Your negatives enter a city archive.","scene":"job",
 tasks:[
 ["Meter shadows","Preserve detail","curiosity","Clouds held.","Faces glowed.","Shadows opened."],
 ["Print a test","Compare paper grades","smarts","Black deepened.","Grain softened.","Texture appeared."],
 ["Frame a scene","Show surroundings","happiness","Context emerged.","Depth grew.","A gesture spoke."],
 ["Sequence images","Build a visual essay","charisma","Readers lingered.","Frames connected.","The opener surprised."],
 ["Scout daylight","Track changing angles","energy","Reflections faded.","Light wrapped.","Shadows shortened."],
 ["Tone a print","Balance highlights","smarts","Snow sparkled.","Details held.","Greys separated."],
 ["Follow a subject","Document daily rituals","reputation","Trust showed.","A routine unfolded.","A portrait emerged."],
 ["Curate an issue","Choose a cover image","happiness","Sales lifted.","Letters arrived.","The story travelled."]],
 events:[
 ["Fog obscures the skyline assignment.","Photograph silhouettes","Extend the location permit"],
 ["A caption misidentifies a subject.","Verify field notes","Arrange a follow-up visit"],
 ["A magazine offers a double spread.","Select a panorama","Order a large proof"],
 ["A portrait subject withdraws consent.","Choose another frame","Book a replacement sitting"],
 ["A print shows uneven streaks.","Inspect the process","Replace printing stock"],
 ["A coastal shoot moves to dusk.","Review light levels","Rent stabilisation gear"],
 ["An archive lacks photographer credits.","Trace contact sheets","Hire a rights researcher"],
 ["A layout crops out important context.","Suggest another crop","Commission layout changes"],
 ["A museum wants exhibition prints.","Select archival frames","Hire a master printer"],
 ["An editor requests a misleading alteration.","Defend documentary standards","Seek ethics consultation"],
 ["A photo essay needs another season.","Revisit local subjects","Fund extended travel"],
 ["A permanent collection requests reproduction rights.","Negotiate attribution","Arrange licensing advice"]]
};
