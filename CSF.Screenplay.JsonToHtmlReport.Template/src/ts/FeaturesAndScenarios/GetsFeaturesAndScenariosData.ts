import { ScreenplayReport } from "../AugmentedScreenplayReport";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData";


export interface GetsFeaturesAndScenariosData {
    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData;
}
