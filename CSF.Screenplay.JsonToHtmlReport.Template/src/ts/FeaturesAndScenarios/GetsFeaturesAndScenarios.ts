import { FeaturesAndScenarios } from "./FeaturesAndScenariosModels";
import { ScreenplayReport } from "../ReportLoader";

export interface GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport): FeaturesAndScenarios;
}
