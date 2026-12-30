import { GetsFeaturesAndScenarios } from "./GetsFeaturesAndScenarios";
import { FeaturesAndScenarios, HasScenarios, FeatureContainer } from "./FeaturesAndScenariosModels";
import { ScreenplayReport, IdentifierAndNameModel, PerformanceReport } from "../ReportModels";
import { v4 as uuid } from 'uuid';

export class ScenarioAggregator implements GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport) : FeaturesAndScenarios {
        return report.Performances.reduce((acc : FeaturesAndScenarios, perf) => this.#reducePerformance(acc, perf),
                                          { features: {}, noFeatureScenarios: { scenarios: [], itemKey: uuid(), get children() { return [...this.scenarios] } } });
    }

    #reducePerformance(accumulator : FeaturesAndScenarios, performance : PerformanceReport) {
        const acc = {...accumulator};
        const names = performance.NamingHierarchy;
        const feature = this.#getFeature(names);
        const scenario = this.#getScenario(names);
        const scenarioContainer = { scenario, performance, itemKey: uuid(), get children() { return [...this.performance.Reportables] } };            
        const featureContainer = this.#getFeatureContainer(acc, feature);
        
        featureContainer.scenarios.push(scenarioContainer);
        return acc;
    }

    /**
     * Gets the {@link IdentifierAndNameModel} which is one-step removed from the end of the naming
     * hierarchy, if it exists.
     * 
     * @param names The naming hierarchy for the current scenario
     * @returns The feature-name model, or an artificial 'No feature' feature.
     */
    #getFeature(names : readonly IdentifierAndNameModel[]) : IdentifierAndNameModel {
        return names.length > 1 ? names.at(-2)! : IdentifierAndNameModel.create('No feature', true);
    }

    /**
     * Gets the {@link IdentifierAndNameModel} which is at the end of the naming
     * hierarchy, if it exists.
     * 
     * @param names The naming hierarchy for the current scenario
     * @returns The scenario-name model, or an artificial 'No scenario' scenario.
     */
    #getScenario(names : readonly IdentifierAndNameModel[]) : IdentifierAndNameModel {
        return names.length > 0 ? names.at(-1)! : IdentifierAndNameModel.create('No scenario');
    }

    #getFeatureContainer(accumulator : FeaturesAndScenarios, feature : IdentifierAndNameModel) : HasScenarios | FeatureContainer {
        if (feature.Id === null) return accumulator.noFeatureScenarios;
        const featureId = feature.Id;
        if (Object.hasOwn(accumulator.features, featureId)) return accumulator.features[featureId];
        accumulator.features = {...accumulator.features, [featureId]: this.#createFeatureContainer(feature)};
        return accumulator.features[featureId];
    }

    #createFeatureContainer(feature : IdentifierAndNameModel) : FeatureContainer {
        return { feature, itemKey: uuid(), scenarios: [], get children() { return [...this.scenarios] } };
    }
}

export function getScenarioAggregator() : GetsFeaturesAndScenarios {
    return new ScenarioAggregator();
}