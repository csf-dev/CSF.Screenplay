import { startApp } from './components/App';

await startApp();

// import "./css/index";
// import { getReportLoader } from "./ts/ReportLoader";
// import { activatePage } from "./ts/activatePage";
// import { updateReportTime } from "./ts/updateReportTime";
// import { getScenarioAggregator } from "./ts/ScenarioAggregator";
// import { getReportWriter } from "./ts/ReportWriter";
// import { getLitebox } from "./ts/Litebox";

// document.onreadystatechange = () => {
//     if (document.readyState !== "complete") return;

//     const litebox = getLitebox();
//     const loader = getReportLoader();
//     const report = loader.loadJson();

//     updateReportTime(report.Metadata.Timestamp);
    
//     const aggregator = getScenarioAggregator(report.Performances);
//     const scenariosByFeature = aggregator.getScenariosByFeature();
//     console.debug('Raw scenario data', scenariosByFeature);
//     const reportWriter = getReportWriter();
//     const featureReport = reportWriter.getReport(scenariosByFeature, litebox);

//     activatePage(featureReport);
// }

