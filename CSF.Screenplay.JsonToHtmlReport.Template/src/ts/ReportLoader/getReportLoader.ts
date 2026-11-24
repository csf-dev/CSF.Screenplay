import { LoadsReport } from "./LoadsReport";
import { ReportLoader } from "./ReportLoader";


export function getReportLoader(): LoadsReport {
    return new ReportLoader();
}
