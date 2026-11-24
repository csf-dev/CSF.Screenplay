import { GetsFeaturesAndScenarios } from "./GetsFeaturesAndScenarios";
import { FeaturesAndScenarios, HasScenarios, FeatureContainer } from "./FeaturesAndScenariosModels";
import { ScreenplayReport, IdentifierAndNameModel, PerformanceReport, PerformableReport, ReportableModel, performableReportKind } from "../ReportLoader";
import { v4 as uuid } from 'uuid';

export class ScenarioAggregator implements GetsFeaturesAndScenarios {
    getScenariosByFeature(report : ScreenplayReport) : FeaturesAndScenarios {
        return report.Performances.reduce((accumulator : FeaturesAndScenarios, performance) => {
            const names = performance.NamingHierarchy;
            const feature = this.#getFeature(names);
            const scenario = this.#getScenario(names);
            this.#addKeysRecursively(performance);
            const scenarioContainer = { scenario, performance, itemKey: uuid() };            
            const featureContainer = this.#getFeatureContainer(accumulator, feature);
            
            featureContainer.scenarios.push(scenarioContainer);
            return accumulator;
        }, { features: {}, noFeatureScenarios: { scenarios: [], itemKey: uuid() } });
    }

    #getFeature(names : IdentifierAndNameModel[]) : IdentifierAndNameModel {
        return names.length > 1
            ? names.at(-2)!
            : { Id: null, Name: "No Feature", IsGeneratedId: true };
    }

    #getScenario(names : IdentifierAndNameModel[]) : IdentifierAndNameModel {
        if (names.length > 0) return names.at(-1)!;
        return { Id: uuid(), Name: "No Scenario", IsGeneratedId: true };
    }

    #getFeatureContainer(accumulator : FeaturesAndScenarios, feature : IdentifierAndNameModel) : HasScenarios | FeatureContainer {
        if (feature.Id === null) return accumulator.noFeatureScenarios;
        const featureId = feature.Id;
        if (Object.hasOwn(accumulator.features, featureId)) return accumulator.features[featureId];
        accumulator.features[featureId] = this.#createFeatureContainer(feature);
        return accumulator.features[featureId];
    }

    #createFeatureContainer(feature : IdentifierAndNameModel) : FeatureContainer {
        return { feature: { Id: feature.Id, Name: feature.Name, IsGeneratedId: feature.IsGeneratedId }, itemKey: uuid(), scenarios: [] };
    }

    #addKeysRecursively(report : PerformanceReport) {
        const openList = [...report.Reportables];
        for(let current = openList.pop() ; !!current; current = openList.pop()) {
            current.itemKey = uuid();

            if(current.Kind == performableReportKind && current.Reportables)
                openList.push(...current.Reportables);
        }
    }
}

export function getScenarioAggregator() : GetsFeaturesAndScenarios {
    return new ScenarioAggregator();
}