import { FeaturesAndScenarios } from "./FeaturesAndScenariosModels";
import { ScreenplayReport } from "../AugmentedScreenplayReport";

export interface GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport): FeaturesAndScenarios;
}
