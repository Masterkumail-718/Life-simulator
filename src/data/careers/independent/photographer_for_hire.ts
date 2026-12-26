import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const photographer_for_hire:Profession={
 rules:{...professionRules.software,...jobRules.photographer_for_hire},
 skills:["Client posing","Location lighting","Wedding coverage","Studio sales"],
 paths:[{"name":"Weddings","ranks":["Second shooter","Wedding photographer","Lead photographer","Destination specialist","Wedding studio owner"],"skill":2},{"name":"Studio","ranks":["Portrait aide","Portrait photographer","Studio lead","Studio manager","Portrait proprietor"],"skill":3},{"name":"Lighting","ranks":["Light assistant","Location shooter","Lighting specialist","Lighting director","Photography instructor"],"skill":1}],
 "workplace":"Portrait studio","boss":"Booking partner, warm","clients":"Couples and families","rhythm":"Weekend ceremonies and weekday galleries","culture":"Obtain permission before sharing","peers":["Quick assistant","Patient retoucher","Creative stylist","Exact album maker"],"perk":"Personal print lab credits.","retirement":"Families return for anniversary portraits.","scene":"job",
 tasks:[
 ["Guide couples","Suggest relaxed poses","curiosity","Hands relaxed.","Smiles warmed.","Laughter came."],
 ["Shape daylight","Review window angles","smarts","Faces glowed.","Shadows softened.","Eyes sparkled."],
 ["Plan ceremony shots","Confirm key moments","happiness","Rings shone.","Vows captured.","Guests smiled."],
 ["Quote packages","Match album choices","charisma","Orders grew.","Prices clarified.","Bookings landed."],
 ["Photograph families","Invite natural interaction","energy","Children laughed.","Groups settled.","Pets posed."],
 ["Test backdrops","Compare portrait lighting","smarts","Colours lifted.","Glare faded.","Contrast held."],
 ["Cover receptions","Follow candid reactions","reputation","Tears sparkled.","Dancers spun.","Toasts landed."],
 ["Deliver galleries","Review private selections","happiness","Albums sold.","Clients shared.","Referrals came."]],
 events:[
 ["Rain changes a portrait session.","Find covered locations","Hire indoor space"],
 ["A client declines public portfolio use.","Keep images private","Commission model shots"],
 ["A couple requests annual portraits.","Reserve anniversary dates","Design a keepsake package"],
 ["A venue restricts camera placement.","Agree approved positions","Hire suitable lenses"],
 ["A toddler needs a shorter session.","Prioritise family portraits","Book a return visit"],
 ["An album proof cuts off a face.","Adjust image placement","Order another proof"],
 ["Two ceremonies request the same date.","Refer a trusted colleague","Hire another photographer"],
 ["A gallery link reaches an incorrect recipient.","Restrict access immediately","Arrange privacy assistance"],
 ["A wedding timeline omits group photos.","Coordinate with planner","Extend photo coverage"],
 ["A memory card reports errors.","Switch to verified backups","Hire recovery specialists"],
 ["A destination booking involves travel permits.","Confirm venue rules","Arrange permit assistance"],
 ["A growing portrait queue delays delivery.","Set realistic turnaround","Hire authorised editing help"]]
};
