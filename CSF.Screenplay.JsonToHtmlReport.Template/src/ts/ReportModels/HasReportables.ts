import { AugmentedReportableModel } from "./AugmentedReportableModel";

export interface HasReportables {
    Reportables: readonly AugmentedReportableModel[]
}