import { ScreenplayReport } from "../ReportLoader";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData";


export interface GetsFeaturesAndScenariosData {
    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData;
}
