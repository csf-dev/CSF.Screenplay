import { ReportMetadata } from "../ReportLoader";


export class AugmentedReportMetadata {
    #metadata: ReportMetadata;

    get Timestamp() { return this.#metadata.Timestamp; }
    get ReportVersion() { return this.#metadata.ReportVersion; }

    constructor(metadata: ReportMetadata) {
        this.#metadata = metadata;
    }
}
