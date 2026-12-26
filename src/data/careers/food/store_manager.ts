import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const store_manager:Profession={
 rules:{...professionRules.software,...jobRules.store_manager},
 skills:["Retail forecasting","Team coaching","Category buying","Store operations"],
 paths:[{"name":"Buying","ranks":["Category assistant","Buyer","Senior buyer","Category manager","Range lead","Buying manager","Merchandise head","Buying director"],"skill":2},{"name":"Operations","ranks":["Duty supervisor","Assistant manager","Store manager","Flagship manager","Area manager","District head","Regional manager","Retail director"],"skill":3},{"name":"People","ranks":["Team coach","Department lead","Training supervisor","Training manager","Development lead","Area trainer","Academy head","People director"],"skill":1}],
 "workplace":"Department store","boss":"District chief, ambitious","clients":"Household shoppers","rhythm":"Opening huddles and closing reports","culture":"Measure service alongside sales","peers":["Friendly supervisor","Blunt buyer","Precise stock lead","Creative dresser"],"perk":"Quarterly store performance bonus.","retirement":"Your leadership award goes to a former trainee.","scene":"job",
 tasks:[
 ["Forecast footfall","Review weekend traffic","curiosity","Peaks matched.","Cover improved.","Queues fell."],
 ["Coach supervisors","Practise giving feedback","smarts","Goals clarified.","Confidence rose.","Staff stayed."],
 ["Select ranges","Compare shelf returns","happiness","Winners emerged.","Stock moved.","Margins grew."],
 ["Open departments","Check staff readiness","charisma","Doors opened.","Displays shone.","Teams settled."],
 ["Review shrinkage","Reconcile inventory counts","energy","Losses narrowed.","Errors surfaced.","Counts matched."],
 ["Plan development","Offer stretch duties","smarts","Deputies grew.","Skills spread.","Morale lifted."],
 ["Negotiate purchases","Balance volume and storage","reputation","Orders shrank.","Space returned.","Terms improved."],
 ["Manage branches","Compare store performance","happiness","Leaders shared.","Sales recovered.","Service aligned."]],
 events:[
 ["A weekend roster misses opening cover.","Swap supervisor shifts","Fund early cover"],
 ["An aisle display obstructs mobility aids.","Clear the aisle","Replace fixtures"],
 ["A department beats its service target.","Recognise the team","Sponsor staff lunch"],
 ["A stocktake interrupts a seasonal sale.","Count by department","Hire counting staff"],
 ["A vendor requests an exclusive endcap.","Review range strategy","Test alternative layouts"],
 ["A customer survey flags slow refunds.","Review service steps","Add returns training"],
 ["A floor supervisor requests advancement.","Assign mentoring duties","Fund leadership study"],
 ["A warehouse delay threatens promotional stock.","Change featured lines","Book direct delivery"],
 ["A lease renewal raises occupancy costs.","Review floor productivity","Seek lease advice"],
 ["A flagship refit disrupts nearby shops.","Phase store works","Hire visitor guides"],
 ["A district manager wants inconsistent staffing cuts.","Present traffic evidence","Commission staffing review"],
 ["A regional rollout needs local adaptations.","Consult branch managers","Fund pilot stores"]]
};
