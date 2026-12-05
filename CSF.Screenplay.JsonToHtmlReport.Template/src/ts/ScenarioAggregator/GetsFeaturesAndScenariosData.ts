import { ScreenplayReport } from "../ReportModels";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData";


export interface GetsFeaturesAndScenariosData {
    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData;
}
