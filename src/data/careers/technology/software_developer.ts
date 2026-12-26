import {professionRules} from '../../../config';
import type {Profession} from '../../professions';
export const developer:Profession={
 rules:professionRules.software,skills:['Debugging','Interface design','Software architecture','Technical mentoring'],
 paths:[
 {name:'Engineering management',skill:3,ranks:['Associate developer','Application developer','Delivery lead','Engineering manager','Director of engineering']},
 {name:'Architecture',skill:2,ranks:['Junior programmer','Systems developer','Senior systems developer','Staff engineer','Software architect']},
 {name:'Startup studio',skill:1,ranks:['Prototype developer','Product engineer','Founding engineer','Technical cofounder','Chief technology officer']}],
 workplace:'Product engineering office',scene:'job',boss:'Engineering lead · candid',
 peers:['Test engineer · methodical','Product designer · curious','Release engineer · cautious','Technical writer · precise','Support engineer · patient'],
 clients:'Businesses scheduling deliveries',rhythm:'Morning stand-up, two focus blocks and afternoon code review.',culture:'Small releases and blameless incident reviews.',
 perk:'A protected afternoon for an open-source project.',retirement:'You pass your build tools and design notes to the next maintainers.',
 tasks:[
 ['Reproduce a crash','Isolate a failing delivery form.','smarts','A blank postcode exposed the failing check.','A missing street name caused the crash.','A saved example reproduced the intermittent fault.'],
 ['Prototype a screen','Sketch a route picker for small displays.','curiosity','Drivers found the route selector in one tap.','The dispatcher liked your compact labels.','The stop list is readable in bright sunlight.'],
 ['Map data flow','Trace bookings through dispatch.','smarts','You caught a redundant lookup.','A diagram revealed late updates.','The team agreed on one source for departure times.'],
 ['Pair on a fix','Guide a new hire through a regression.','charisma','Your partner caught the original bug.','A junior explained the fix without notes.','Your colleague finished the patch unaided.'],
 ['Profile slow searches','Measure queries against route history.','smarts','A smaller query cut the morning wait.','The slowest search now reads one day of records.','You isolated the slow depot filter.'],
 ['Test keyboard access','Navigate booking without a mouse.','curiosity','Focus now follows the selected parcel.','Keyboard booking works end to end.','You fixed a focus trap in the date picker.'],
 ['Split the scheduler','Separate recurring and urgent jobs.','smarts','Urgent jobs bypass the weekly queue.','A separate worker handles holidays.','Overnight processing stopped blocking orders.'],
 ['Lead an incident review','Investigate a missed delivery update.','charisma','The team will monitor stale dashboards.','An incident timeline replaced speculation.','Two teams rehearsed a release rollback.']],
 events:[
 ['Duplicate parcels jeopardise a demo.','Trace the repeated request','Book an independent test session'],
 ['A shop owner praised the map. A testimonial could build trust.','Write a case study','Commission a filmed interview'],
 ['Tests stalled. The release window is closing.','Separate the flaky test','Rent a clean test runner'],
 ['A driver needs bigger controls to see the last stop.','Test compact route cards','Fund an accessibility review'],
 ['An inaccurate delivery estimate confused customers.','Clarify the estimate','Arrange a customer panel'],
 ['Training in tracing could shorten outages.','Pair on a slow booking','Sponsor a tracing workshop'],
 ['Conflicting parcel identifiers blocked integration.','Write a translation layer','Hire an integration specialist'],
 ['A warehouse trial doubled volume and slowed the dashboard.','Measure queue delays','Provision extra capacity'],
 ['A new routing library looks faster but lacks maintenance.','Review the release history','Fund compatibility trials'],
 ['Weekend coverage exhausted the on-call team.','Negotiate rotating shifts','Hire weekend relief'],
 ['A data export contains unnecessary personal details. Privacy approval is pending.','Remove unused columns','Arrange a compliance audit'],
 ['A new regional launch needs leadership. Your current team risks losing focus.','Develop a deputy lead','Fund a launch team']]
};
