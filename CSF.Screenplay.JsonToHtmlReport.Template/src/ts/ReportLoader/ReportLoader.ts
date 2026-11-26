import type { ScreenplayReport } from "./ScreenplayReport";
import { LoadsReport } from "./LoadsReport";

export class ReportLoader implements LoadsReport {
    loadJson(jsonContent : string) : Promise<ScreenplayReport> {
        try {
            return Promise.resolve(JSON.parse(jsonContent));
        } catch (error : unknown) {
            throw new Error('Failed to parse JSON content whilst loading a Screenplay report', {cause: error});
        }
    }
}

