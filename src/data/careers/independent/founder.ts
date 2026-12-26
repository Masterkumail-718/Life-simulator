import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const founder:Profession={
 rules:{...professionRules.software,...jobRules.founder},
 skills:["Customer discovery","Fundraising","Product strategy","Team building"],
 paths:[{"name":"Product","ranks":["Idea founder","Prototype founder","Product founder","Product chief","Innovation chair","Venture builder"],"skill":2},{"name":"Leadership","ranks":["Solo founder","Team founder","Managing founder","Chief executive","Executive chair","Serial founder"],"skill":3},{"name":"Capital","ranks":["Bootstrapped founder","Pitch lead","Funding founder","Investment lead","Venture partner","Fund principal"],"skill":1}],
 "workplace":"Startup workspace","boss":"Board chair, challenging","clients":"Early adopters","rhythm":"Customer calls between planning sessions","culture":"Demonstrate real demand","peers":["Inventive cofounder","Frugal controller","Driven salesperson","Empathetic designer"],"perk":"Founder equity stake.","retirement":"A successor continues your founding mission.","scene":"job",
 tasks:[
 ["Validate demand","Ask about buying habits","curiosity","Interest surfaced.","Assumptions shifted.","Buyers returned."],
 ["Pitch backers","Explain revenue logic","smarts","Questions grew.","Interest rose.","Meetings followed."],
 ["Define minimum scope","Choose essential features","happiness","Costs fell.","Launch advanced.","Focus sharpened."],
 ["Recruit partners","Compare complementary skills","charisma","Gaps closed.","Roles aligned.","Talent joined."],
 ["Study churn","Contact departing customers","energy","Friction surfaced.","Priorities changed.","Loyalty improved."],
 ["Model runway","Estimate funding needs","smarts","Months stretched.","Risks clarified.","Targets settled."],
 ["Test pricing","Compare willingness to pay","reputation","Orders rose.","Margins held.","Value clicked."],
 ["Build leadership","Delegate operating decisions","happiness","Time returned.","Managers grew.","Delivery improved."]],
 events:[
 ["A prototype attracts praise without orders.","Interview hesitant buyers","Run a sales trial"],
 ["A cofounder questions role boundaries.","Clarify responsibilities","Fund facilitated discussion"],
 ["A first customer offers a testimonial.","Request written permission","Produce a case study"],
 ["A pilot buyer wants custom work.","Compare reusable features","Hire contract development"],
 ["A backer requests unrealistic growth claims.","Present supported projections","Seek financial review"],
 ["A launch exposes support gaps.","Handle early requests","Hire onboarding help"],
 ["A key recruit wants ownership terms.","Discuss incentive principles","Book equity advice"],
 ["A funding round takes longer than planned.","Review operating costs","Arrange bridge advice"],
 ["A distributor requests regional exclusivity.","Assess channel tradeoffs","Hire commercial counsel"],
 ["A board member challenges expansion timing.","Review market evidence","Commission feasibility research"],
 ["An acquisition offer divides the founders.","Discuss long-term goals","Arrange independent valuation"],
 ["A succession proposal needs team support.","Introduce future leaders","Fund transition coaching"]]
};
