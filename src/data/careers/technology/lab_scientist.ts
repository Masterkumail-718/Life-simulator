import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const lab_scientist:Profession={
 rules:{...professionRules.software,...jobRules.lab_scientist},
 skills:["Spectrometry","Reference standards","Materials testing","Laboratory quality"],
 paths:[{"name":"Materials","ranks":["Sample aide","Bench analyst","Glaze scientist","Testing specialist","Ceramics lead","Materials principal","Research head"],"skill":2},{"name":"Quality","ranks":["Records trainee","Quality analyst","Validation scientist","Quality supervisor","Accreditation lead","Quality principal","Laboratory director"],"skill":3},{"name":"Metrology","ranks":["Standards aide","Calibration analyst","Measurement scientist","Metrologist","Standards lead","Reference fellow","Chief metrologist"],"skill":1}],
 "workplace":"Ceramics laboratory","boss":"Lab chief, fastidious","clients":"Pottery manufacturers","rhythm":"Instrument checks before sample runs","culture":"No result without a traceable specimen","peers":["Quiet microscopist","Tidy custodian","Curious chemist","Frank safety rep"],"perk":"Kiln time for a personal glaze collection.","retirement":"Your reference tiles stay in the display case.","scene":"job",
 tasks:[
 ["Read spectra","Compare glaze colour peaks","curiosity","A blue peak shifted.","The reference matched.","A coating stood out."],
 ["Check a standard","Verify its assigned value","smarts","Drift stayed low.","The certificate agreed.","An offset appeared."],
 ["Score tile cracks","Compare fired samples","happiness","The thin tile held.","A pattern emerged.","The glaze resisted crazing."],
 ["Audit sample labels","Reconcile bench records","charisma","A swap was caught.","The chain held.","A date was recovered."],
 ["Compare instruments","Measure one reference tile","energy","Both readings agreed.","One lamp had aged.","Scatter narrowed."],
 ["Estimate uncertainty","Combine measurement errors","smarts","The range widened.","Rounding improved.","The estimate held up."],
 ["Review a fracture","Interpret break surfaces","reputation","A void explained failure.","The edge was sound.","A weak layer showed."],
 ["Validate a method","Run a blind comparison","happiness","Another lab agreed.","The limit held.","The method earned approval."]],
 events:[
 ["A chipped test tile threatens a comparison.","Document exclusion","Order a matching tile"],
 ["A balance certificate expires before inspection.","Pause weighing","Book calibration"],
 ["A potter donates antique shards for the archive.","Catalogue fragments","Buy archival trays"],
 ["A lamp flickers during a colour run.","Flag affected readings","Replace the lamp"],
 ["Two batches share a sample number.","Trace intake forms","Request fresh specimens"],
 ["A kiln log loses a day of readings.","Qualify the report","Repeat the firing"],
 ["A customer challenges a stain rating.","Explain the scale","Arrange blind scoring"],
 ["An interlab trial reveals unusual scatter.","Review uncertainty","Sponsor cross-testing"],
 ["A new glaze falls outside the validated range.","Limit reporting","Fund method extension"],
 ["A museum requests evidence of common clay origins.","Compare archived spectra","Commission mineral analysis"],
 ["The accreditation panel questions an old exemption.","Withdraw the exception","Hire a quality assessor"],
 ["A factory wants a faster release method without losing precision.","Design paired trials","Fund instrument upgrades"]]
};
