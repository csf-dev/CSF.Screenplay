import { ScreenplayReport } from "../AugmentedScreenplayReport";
import type { ScreenplayReport as ReportModel } from "./ReportModel";
import { LoadsReport } from "./LoadsReport";

export class ReportLoader implements LoadsReport {
    loadJson(jsonContent : string) : Promise<ScreenplayReport> {
        try {
            const reportModel = JSON.parse(jsonContent) as ReportModel;
            const augmentedReport = new ScreenplayReport(reportModel);
            return Promise.resolve(augmentedReport);
        } catch (error : unknown) {
            throw new Error('Failed to parse JSON content whilst loading a Screenplay report', {cause: error});
        }
    }
}

