import { ScreenplayReport } from "../AugmentedScreenplayReport";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData";
import { GetsFeaturesAndScenariosData } from "./GetsFeaturesAndScenariosData";

export class CachingFeaturesAndScenariosDecorator implements GetsFeaturesAndScenariosData {
    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData {
        if (!cachedFeaturesAndScenarios)
            cachedFeaturesAndScenarios = this.wrapped.getFeaturesAndScenarios(report);
        return cachedFeaturesAndScenarios;
    }
    constructor(private readonly wrapped: GetsFeaturesAndScenariosData) { }
}

let cachedFeaturesAndScenarios: FeaturesAndScenariosData | null = null;

