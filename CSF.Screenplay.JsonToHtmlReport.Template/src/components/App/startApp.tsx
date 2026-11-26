import { render } from "preact"
import { App } from './App';
import { getElementByIdNotNull } from "../../ts/Utils";
import { FeaturesAndScenarios } from '../Navigation';
import { getReportLoader } from "../../ts/ReportLoader";

const
    appElementId = 'app',
    reportContentId = 'reportSrc';
const defaultViewMode = FeaturesAndScenarios;

export const startApp = async () => {
    const
        appElement = getElementByIdNotNull(appElementId),
        reportContent = getElementByIdNotNull(reportContentId);

    // Initial render, before the report is loaded
    render(<App viewMode={defaultViewMode} />, appElement);
    const reportLoader = getReportLoader();
    const report = await reportLoader.loadJson(reportContent.textContent);

    // Render again, with the report
    render(<App viewMode={defaultViewMode} report={report} />, appElement);
}