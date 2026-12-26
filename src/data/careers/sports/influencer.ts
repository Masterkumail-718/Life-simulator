import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const influencer:Profession={
 rules:{...professionRules.software,...jobRules.influencer},
 skills:["Audience listening","Short video","Brand partnerships","Creator management"],
 paths:[{"name":"Partnerships","ranks":["Reviewer","Micro influencer","Ambassador","Campaign face","Brand partner","Label founder","Brand owner"],"skill":2},{"name":"Management","ranks":["Social contributor","Creator","Channel lead","Creator mentor","Talent manager","Agency partner","Agency founder"],"skill":3},{"name":"Video","ranks":["Clip maker","Video creator","Short host","Series host","Featured creator","Format producer","Creator director"],"skill":1}],
 "workplace":"Lifestyle studio","boss":"Talent agent, selective","clients":"Followers and sponsors","rhythm":"Morning shoots and evening replies","culture":"Disclose paid relationships","peers":["Creative stylist","Direct editor","Careful manager","Friendly community aide"],"perk":"Preview samples for honest reviews.","retirement":"Your followers compile favourite posts.","scene":"job",
 tasks:[
 ["Read comments","Find recurring requests","curiosity","Questions clustered.","Fans inspired.","Trends surfaced."],
 ["Shoot a reel","Try concise framing","smarts","Hooks worked.","Shares rose.","Viewers stayed."],
 ["Vet sponsors","Compare audience values","happiness","A match emerged.","Trust held.","Terms improved."],
 ["Plan posts","Balance paid content","charisma","Fatigue eased.","Reach steadied.","Replies grew."],
 ["Poll followers","Compare topic demand","energy","Ideas flowed.","Votes surged.","Preferences clarified."],
 ["Edit captions","Improve silent viewing","smarts","Words aligned.","Shares climbed.","Access improved."],
 ["Launch collaboration","Explain partner involvement","reputation","Labels showed.","Fans responded.","Orders rose."],
 ["Coach creators","Review sustainable routines","happiness","Boundaries held.","Consistency grew.","Burnout eased."]],
 events:[
 ["A follower questions a gifted sample.","Clarify the relationship","Commission disclosure graphics"],
 ["A clip reveals a private address.","Withdraw the clip","Fund secure editing"],
 ["A fan club proposes a community picnic.","Set public boundaries","Book managed space"],
 ["A partner requests unsupported product claims.","Refuse misleading wording","Hire claim reviewers"],
 ["A travel post lacks location permission.","Remove identifying scenes","Arrange authorised filming"],
 ["A trend pressures you to overshare.","Set personal limits","Consult a creator coach"],
 ["An account copies your original photos.","Report attribution concerns","Seek rights advice"],
 ["A brand delays payment after publication.","Review agreed milestones","Hire invoice support"],
 ["A miscaption spreads among followers.","Post a visible correction","Commission corrected edits"],
 ["A launch needs accessible descriptions.","Write image descriptions","Hire accessibility editors"],
 ["A sponsor wants exclusivity across categories.","Negotiate narrower scope","Arrange agency counsel"],
 ["An agency offer would reduce creative control.","Request editorial guarantees","Fund independent management"]]
};
