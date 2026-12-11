import { ScreenplayReport } from "../ReportModels"
import { CachingFeaturesAndScenariosDecorator } from "./CachingFeaturesAndScenariosDecorator";
import { FeaturesAndScenariosData } from "./FeaturesAndScenariosData"
import { GetsFeaturesAndScenarios } from "./GetsFeaturesAndScenarios"
import { GetsFeaturesAndScenariosData } from "./GetsFeaturesAndScenariosData";
import { getScenarioAggregator } from "./ScenarioAggregator";
import { GetsSummaryData, getSummaryDataGenerator } from "./SummaryDataGenerator";

export class FeaturesAndScenariosProvider implements GetsFeaturesAndScenariosData {
    readonly #scenarioAggregator : GetsFeaturesAndScenarios;
    readonly #summaryProvider : GetsSummaryData;

    getFeaturesAndScenarios(report: ScreenplayReport): FeaturesAndScenariosData {
        const featuresAndScenarios = this.#scenarioAggregator.getScenariosByFeature(report);
        const summary = this.#summaryProvider.getSummaryData(featuresAndScenarios);
        return { featuresAndScenarios, summary };
    }

    constructor() {
        this.#scenarioAggregator = getScenarioAggregator();
        this.#summaryProvider = getSummaryDataGenerator();
    }
}

export const getFeaturesAndScenariosProvider : () => GetsFeaturesAndScenariosData = () => {
    return new CachingFeaturesAndScenariosDecorator(new FeaturesAndScenariosProvider());
}
