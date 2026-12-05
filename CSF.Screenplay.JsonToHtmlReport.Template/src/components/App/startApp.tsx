import { render } from "preact"
import { App } from './App';
import { getReportLoader } from "../../ts/ReportLoader";

const
    appElementId = 'app',
    reportContentId = 'reportSrc';

export const startApp = async () => {
    const
        appElement = getElementByIdNotNull(appElementId),
        reportContent = getElementByIdNotNull(reportContentId);

    // Initial render, before the report is loaded
    render(<App />, appElement);
    const reportLoader = getReportLoader();
    const report = await reportLoader.loadJson(reportContent.textContent);

    // Render again, with the report
    render(<App report={report} />, appElement);
}

/**
 * Like `document.getElementById` but will throw if the element does not exist.
 */
const getElementByIdNotNull = <TElement extends HTMLElement = HTMLElement>(id : string) : TElement => {
    const element = document.getElementById(id) as TElement | null;
    if(!element) throw new Error(`The HTML element with id '${id}' must exist`);
    return element;
}