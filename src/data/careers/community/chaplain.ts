import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const chaplain:Profession={
 rules:{...professionRules.software,...jobRules.chaplain},
 skills:["Pastoral listening","Multifaith care","Bereavement support","Chaplaincy leadership"],
 paths:[{"name":"Pastoral","ranks":["Chaplain aide","Ward chaplain","Staff chaplain","Bereavement chaplain","Senior chaplain","Pastoral lead"],"skill":2},{"name":"Leadership","ranks":["Visiting chaplain","Duty chaplain","Team chaplain","Coordinating chaplain","Head chaplain","Spiritual care director"],"skill":3},{"name":"Multifaith","ranks":["Faith visitor","Spiritual carer","Multifaith chaplain","Liaison chaplain","Inclusion lead","Multifaith director"],"skill":1}],
 "workplace":"Hospital reflection room","boss":"Senior chaplain, gentle","clients":"Patients and carers","rhythm":"Bedside requests and quiet vigils","culture":"Visit only by invitation","peers":["Compassionate nurse","Reflective volunteer","Steady social worker","Patient faith liaison"],"perk":"Contemplative study days.","retirement":"A memory garden remembers your vigils.","scene":"job",
 tasks:[
 ["Offer presence","Follow the patient's wishes","curiosity","Silence comforted.","A story emerged.","Fear eased."],
 ["Find faith contacts","Respect personal traditions","smarts","Visitors arrived.","Customs honoured.","Trust grew."],
 ["Host remembrance","Invite shared memories","happiness","Names spoken.","Families connected.","Stories lived."],
 ["Arrange vigils","Coordinate requested visits","charisma","Companions arrived.","Rest returned.","Care continued."],
 ["Support staff","Listen after difficult shifts","energy","Voices softened.","Grief surfaced.","Teams connected."],
 ["Prepare quiet space","Accommodate differing needs","smarts","Stillness settled.","Privacy improved.","Visitors rested."],
 ["Guide grief circles","Allow voluntary sharing","reputation","Memories flowed.","Hope returned.","Friendships began."],
 ["Lead pastoral rounds","Review consent and access","happiness","Boundaries held.","Visits aligned.","Support widened."]],
 events:[
 ["A patient declines a requested visit.","Respect the refusal","Offer neutral reading materials"],
 ["A family requests unfamiliar spiritual support.","Contact recognised representatives","Arrange visiting support"],
 ["A ward requests a moment of reflection.","Lead optional silence","Prepare reflection cards"],
 ["A quiet room receives simultaneous requests.","Agree shared access","Reserve another room"],
 ["A grieving relative wants ongoing contact.","Discuss support boundaries","Arrange bereavement services"],
 ["A volunteer overlooks visit consent.","Review visitor expectations","Fund pastoral training"],
 ["A bedside gathering disturbs nearby patients.","Consult ward staff","Arrange private space"],
 ["A patient requests nonreligious companionship.","Offer open listening","Arrange humanist support"],
 ["A memorial list lacks family permissions.","Confirm preferences","Reprint authorised programmes"],
 ["A night shift requests pastoral coverage.","Rotate on-call duties","Hire relief chaplains"],
 ["A staff loss affects several wards.","Host voluntary gatherings","Arrange grief counselling"],
 ["A hospital merger brings different faith practices.","Consult both communities","Fund inclusive facilities"]]
};
