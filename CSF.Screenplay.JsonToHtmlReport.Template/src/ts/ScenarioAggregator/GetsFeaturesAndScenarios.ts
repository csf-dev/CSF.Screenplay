import { FeaturesAndScenarios } from "./FeaturesAndScenariosModels";
import { ScreenplayReport } from "../ReportModels";

export interface GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport): FeaturesAndScenarios;
}
