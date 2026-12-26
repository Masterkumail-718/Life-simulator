import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const mechanical_engineer:Profession={
 rules:{...professionRules.software,...jobRules.mechanical_engineer},
 skills:["Vibration analysis","Thermal design","Machine design","Reliability planning"],
 paths:[{"name":"Product design","ranks":["Drawing assistant","Component designer","Pump engineer","Assembly lead","Design authority","Chief mechanical designer"],"skill":2},{"name":"Reliability","ranks":["Maintenance trainee","Condition analyst","Reliability engineer","Outage lead","Fleet specialist","Reliability director"],"skill":3},{"name":"Heat systems","ranks":["Thermal assistant","Cooling analyst","Heat transfer engineer","Cooling lead","Thermal principal","Head of thermal systems"],"skill":1}],
 "workplace":"Pump prototype shop","boss":"Chief designer, exacting","clients":"Water utilities","rhythm":"Bench trials before lunch, design reviews after","culture":"Every failure gets a teardown","peers":["Patient machinist","Blunt fitter","Inventive drafter","Meticulous inspector"],"perk":"Use the model shop for personal inventions.","retirement":"Your sectioned pump becomes a teaching exhibit.","scene":"job",
 tasks:[
 ["Listen for chatter","Compare bearing traces","curiosity","A loose foot stood out.","The hum matched shaft speed.","A worn race rang clearly."],
 ["Map hot spots","Chart casing temperatures","smarts","The seal ran cool.","A heat pocket appeared.","The fins shed heat evenly."],
 ["Redraw a coupling","Allow for shaft movement","happiness","The hubs slid together.","The spacer cleared the guard.","The joint took full travel."],
 ["Plan a shutdown","Reserve a repair window","charisma","The crew got daylight hours.","Two repairs shared a stop.","A spare arrived in time."],
 ["Balance a rotor","Review the spin report","energy","The shake faded.","The rig stayed steady.","Noise fell at full speed."],
 ["Size a cooler","Estimate peak heat load","smarts","The oil stayed stable.","A smaller core sufficed.","The fan ran slower."],
 ["Defend a tolerance","Explain the fit to production","reputation","The shop accepted the gap.","Scrap fell on the next run.","A cheaper finish worked."],
 ["Rebuild the service plan","Use wear histories","happiness","Inspections caught a crack.","Emergency calls fell.","The oldest pump lasted winter."]],
 events:[
 ["A rattling stand masks the acceptance test.","Inspect its mounts","Rent a test bed"],
 ["A casting arrives rough inside the waterway.","Measure flow loss","Order a replacement"],
 ["A fitter spots an awkward grease point before launch.","Revise access","Buy an extension"],
 ["Summer heat trips the trial pump.","Review cooling logs","Hire a thermal lab"],
 ["A utility offers an idle station for endurance trials.","Schedule a visit","Ship a spare unit"],
 ["A seal supplier changes rubber grades mid-build.","Check compatibility","Commission soak tests"],
 ["A bent spindle puts delivery at risk.","Replan assembly","Expedite machining"],
 ["The apprentice wins a design prize and needs a mentor.","Coach the presentation","Fund a model"],
 ["A cracked guard halts demonstrations.","Pause for redesign","Source a rated guard"],
 ["An older fleet needs discontinued impellers.","Recover the drawings","Order a short run"],
 ["A warranty dispute hinges on shaft alignment.","Review installation notes","Hire a surveyor"],
 ["The city wants quieter stations near schools.","Lead an acoustic review","Sponsor a silent prototype"]]
};
