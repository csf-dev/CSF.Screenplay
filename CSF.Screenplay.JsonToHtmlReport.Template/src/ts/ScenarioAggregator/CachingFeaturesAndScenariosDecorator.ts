import { ScreenplayReport } from "../ReportModels";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData";
import { GetsFeaturesAndScenariosData } from "./GetsFeaturesAndScenariosData";

let cachedFeaturesAndScenarios: FeaturesAndScenariosData | null = null;

export class CachingFeaturesAndScenariosDecorator implements GetsFeaturesAndScenariosData {
    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData {
        cachedFeaturesAndScenarios ??= this.wrapped.getFeaturesAndScenarios(report);
        return cachedFeaturesAndScenarios;
    }
    constructor(private readonly wrapped: GetsFeaturesAndScenariosData) { }
}
