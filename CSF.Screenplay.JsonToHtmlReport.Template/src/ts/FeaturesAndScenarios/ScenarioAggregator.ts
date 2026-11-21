import { GetsFeaturesAndScenarios } from "./GetsFeaturesAndScenarios";
import { FeaturesAndScenarios, HasScenarios, FeatureContainer } from "./FeaturesAndScenariosModels";
import { ScreenplayReport, IdentifierAndNameModel } from "../ReportLoader";

export class ScenarioAggregator implements GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport) : FeaturesAndScenarios {
        return report.Performances.reduce((accumulator : FeaturesAndScenarios, performance) => {
            const names = performance.NamingHierarchy;
            const feature = this.#getFeature(names);
            const scenario = this.#getScenario(names);
            const scenarioContainer = { scenario, performance };            
            const featureContainer = this.#getFeatureContainer(accumulator, feature);
            
            featureContainer.scenarios.push(scenarioContainer);
            return accumulator;
        }, { features: {}, noFeatureScenarios: { scenarios: [] } });
    }

    #getFeature(names : IdentifierAndNameModel[]) : IdentifierAndNameModel {
        return names.length > 1
            ? names.at(-2)!
            : { Id: null, Name: "No Feature", IsGeneratedId: true };
    }

    #getScenario(names : IdentifierAndNameModel[]) : IdentifierAndNameModel {
        if (names.length > 0) return names.at(-1)!;
        return { Id: crypto.randomUUID(), Name: "No Scenario", IsGeneratedId: true };
    }

    #getFeatureContainer(accumulator : FeaturesAndScenarios, feature : IdentifierAndNameModel) : HasScenarios | FeatureContainer {
        if (feature.Id === null) return accumulator.noFeatureScenarios;
        const featureId = feature.Id;
        if (Object.hasOwn(accumulator.features, featureId)) return accumulator.features[featureId];
        accumulator.features[featureId] = this.#createFeatureContainer(feature);
        return accumulator.features[featureId];
    }

    #createFeatureContainer(feature : IdentifierAndNameModel) : FeatureContainer {
        return { feature: { Id: feature.Id, Name: feature.Name, IsGeneratedId: feature.IsGeneratedId }, scenarios: [] };
    }
}

export function getScenarioAggregator() : GetsFeaturesAndScenarios {
    return new ScenarioAggregator();
}