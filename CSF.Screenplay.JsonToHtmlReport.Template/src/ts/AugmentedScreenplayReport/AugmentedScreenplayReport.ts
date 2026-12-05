import { ScreenplayReport } from "../ReportLoader";
import { AugmentedPerformanceReport } from "./AugmentedPerformanceReport";
import { AugmentedReportMetadata } from "./AugmentedReportMetadata";

export class AugmentedScreenplayReport {
    #metadata : AugmentedReportMetadata;
    #performances : readonly AugmentedPerformanceReport[];

    get Metadata() { return this.#metadata; }
    get Performances() { return this.#performances; }

    constructor(report : ScreenplayReport) {
        this.#metadata = new AugmentedReportMetadata(report.Metadata);
        this.#performances = report.Performances.map(x => new AugmentedPerformanceReport(x));
    }
}

