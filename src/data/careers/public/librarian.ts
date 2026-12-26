import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const librarian:Profession={
 rules:{...professionRules.software,...jobRules.librarian},
 skills:["Cataloguing","Readers advisory","Collection development","Library programming"],
 paths:[{"name":"Collections","ranks":["Cataloguer","Collections librarian","Acquisitions lead","Curator","Collections chief"],"skill":2},{"name":"Branches","ranks":["Branch librarian","Programme librarian","Branch manager","District librarian","Library director"],"skill":3},{"name":"Reference","ranks":["Reference aide","Reference librarian","Research librarian","Reference lead","Information chief"],"skill":1}],
 "workplace":"Town library","boss":"Chief librarian, curious","clients":"Readers of all ages","rhythm":"Returns before story hour","culture":"Protect borrowing privacy","peers":["Quiet shelver","Lively storyteller","Patient archivist","Tech-savvy assistant"],"perk":"Advance reading copies.","retirement":"A reading bench bears your favourite genre.","scene":"job",
 tasks:[
 ["Classify books","Assign subject headings","curiosity","Search improved.","Titles linked.","Shelves aligned."],
 ["Recommend novels","Explore reading tastes","smarts","A series clicked.","A reader returned.","Genres crossed."],
 ["Review loans","Find collection gaps","happiness","Demand surfaced.","Copies moved.","Holds eased."],
 ["Host storytime","Engage families","charisma","Children joined.","Parents smiled.","Attendance grew."],
 ["Repair records","Merge duplicate editions","energy","Counts aligned.","Holds returned.","Searches shortened."],
 ["Guide research","Locate reliable sources","smarts","A date emerged.","An essay grew.","Facts matched."],
 ["Select acquisitions","Balance formats","reputation","Audio flourished.","Shelves diversified.","Readers approved."],
 ["Coordinate branches","Share travelling exhibits","happiness","Visitors travelled.","Costs fell.","Partners joined."]],
 events:[
 ["A returned book contains personal letters.","Contact the borrower privately","Arrange confidential postage"],
 ["A popular title has months of holds.","Circulate branch copies","Buy extra editions"],
 ["A local author offers a reading.","Host a discussion","Stage an evening event"],
 ["A donation includes fragile newspapers.","Assess local value","Buy archival sleeves"],
 ["A parent challenges a shelf selection.","Explain review policy","Arrange panel review"],
 ["A database subscription expires during exams.","Find alternate indexes","Renew temporary access"],
 ["A leak threatens local history shelves.","Relocate collections","Hire conservation help"],
 ["A reader requests a rare accessible edition.","Use interlibrary lending","Order an audio edition"],
 ["A school requests travelling book boxes.","Rotate spare titles","Fund mobile shelves"],
 ["A catalogue upgrade loses accents.","Review affected headings","Hire metadata support"],
 ["A branch needs quieter reading zones.","Rearrange study tables","Install sound partitions"],
 ["A bookmobile route faces cuts.","Combine neighbourhood stops","Seek sponsored fuel"]]
};
