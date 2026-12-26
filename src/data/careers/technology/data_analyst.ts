import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const data_analyst:Profession={
 rules:{...professionRules.software,...jobRules.data_analyst},
 skills:["Data cleaning","Experiment design","Visualisation","Decision science"],
 paths:[{"name":"Reporting","ranks":["Chart assistant","Dashboard analyst","Visual editor","Reporting lead","Head of visual analytics"],"skill":2},{"name":"Strategy","ranks":["Planning aide","Demand analyst","Decision scientist","Insights manager","Strategy director"],"skill":3},{"name":"Experiments","ranks":["Measurement trainee","Trial analyst","Evaluation specialist","Experiment lead","Chief evaluator"],"skill":1}],
 "workplace":"Transit analytics desk","boss":"Insights lead, probing","clients":"Route planners","rhythm":"Refreshes at dawn, briefings at noon","culture":"Publish uncertainty alongside estimates","peers":["Wry statistician","Patient database steward","Visual thinker","Demanding route manager"],"perk":"A personal research day with open city data.","retirement":"Your ridership atlas enters the transport archive.","scene":"job",
 tasks:[
 ["Clean fare records","Find duplicate journeys","curiosity","Transfers counted once.","A test card vanished.","The totals balanced."],
 ["Define a control","Match similar routes","smarts","The baseline held.","Two corridors matched.","Holiday bias surfaced."],
 ["Plot wait times","Show the longest delays","happiness","A late bus stood out.","The median hid queues.","The map revealed a gap."],
 ["Forecast demand","Estimate weekend trips","charisma","The concert peak matched.","Extra buses filled.","The range covered rain."],
 ["Audit missing stops","Compare feeds with timetables","energy","A depot was absent.","The join recovered stops.","Coverage reached every line."],
 ["Test a new fare","Measure changes in trips","smarts","Riders travelled earlier.","The discount shifted demand.","The gain held up."],
 ["Design a public atlas","Explain route reliability","reputation","Readers found their line.","The legend tested well.","The colours stayed legible."],
 ["Advise on cuts","Estimate displaced riders","happiness","A night link survived.","The board spared transfers.","A cheaper option emerged."]],
 events:[
 ["A counter doubles trips on circular routes.","Deduplicate by journey","Request a corrected feed"],
 ["An empty holiday looks like a ridership crash.","Annotate the chart","Purchase calendar data"],
 ["A dispatcher offers handwritten delay logs.","Code a sample","Pay for transcription"],
 ["A dashboard exposes tiny passenger groups.","Aggregate the cells","Book a privacy audit"],
 ["A fare trial starts during roadworks.","Extend observation","Commission a comparison survey"],
 ["Managers disagree on what counts as late.","Document both definitions","Host a measurement workshop"],
 ["Weekend counts miss cash riders.","Estimate the gap","Hire platform observers"],
 ["A newspaper misreads a confidence band.","Publish a chart guide","Commission an explainer"],
 ["A model underestimates wheelchair boarding time.","Review the assumptions","Fund an access study"],
 ["A depot requests live forecasts before procurement.","Demonstrate historical replay","Rent compute capacity"],
 ["A grant depends on proving the new route helped residents.","Design a follow-up","Commission household interviews"],
 ["A proposed cut saves money but isolates a clinic.","Map alternative journeys","Fund a travel diary study"]]
};
