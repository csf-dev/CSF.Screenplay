import type { ScreenplayReport } from "./ScreenplayReport";
import { LoadsReport } from "./LoadsReport";

export class ReportLoader implements LoadsReport {
    #jsonContent : string;

    constructor(jsonContent : string) {
        this.#jsonContent = jsonContent;
    }

    loadJson() : ScreenplayReport {
        try {
            return JSON.parse(this.#jsonContent);
        } catch (error : unknown) {
            throw new Error('Failed to parse JSON content whilst loading a Screenplay report', {cause: error});
        }
    }
}

export function getReportLoader(jsonContent : string) : LoadsReport {
    return new ReportLoader(jsonContent);
}