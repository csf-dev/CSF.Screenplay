import { PerformanceState, PerformanceReport } from "../ReportLoader";
import { AugmentedReportableModel } from "./AugmentedReportableModel";
import { AugmentedIdentifierAndNameModel } from "./AugmentedIdentifierAndNameModel";
import { HasReportables } from "./HasReportables";


export class AugmentedPerformanceReport implements HasReportables {
    readonly #namingHierarchy: readonly AugmentedIdentifierAndNameModel[];
    readonly #outcome: PerformanceState;
    readonly #started: string;
    readonly #reportables: readonly AugmentedReportableModel[];

    get NamingHierarchy() { return this.#namingHierarchy; }
    get Outcome() { return this.#outcome; }
    get Reportables() { return this.#reportables; }
    get Started() { return this.#started; }

    constructor(performance: PerformanceReport) {
        this.#namingHierarchy = performance.NamingHierarchy.map(x => new AugmentedIdentifierAndNameModel(x));
        this.#outcome = performance.Outcome;
        this.#started = performance.Started;
        this.#reportables = performance.Reportables.map(x => new AugmentedReportableModel(x));
    }
}
