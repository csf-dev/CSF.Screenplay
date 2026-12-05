import { render } from "preact"
import { App } from './App';
import { getReportLoader } from "../../ts/ReportLoader";

export const startApp = async () => {
    const
        appElement = document.getElementById('app')!,
        reportContent = document.getElementById('reportSrc')!,
        reportLoader = getReportLoader();

    // Render once, before the report is loaded, then again once it is
    render(<App />, appElement);
    const report = await reportLoader.loadJson(reportContent.textContent);
    render(<App report={report} />, appElement);
}
