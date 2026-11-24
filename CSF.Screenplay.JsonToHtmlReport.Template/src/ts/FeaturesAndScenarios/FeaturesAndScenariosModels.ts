import { IdentifierAndNameModel, PerformanceReport } from "../ReportLoader/ScreenplayReport"

export interface Collapsible {
    itemKey : string
}

export interface HasScenarios extends Collapsible {
    scenarios: ScenarioContainer[],
}

export interface FeatureContainer extends HasScenarios {
    feature: IdentifierAndNameModel,
}

export type ScenarioContainerItem = HasScenarios | FeatureContainer;

export interface ScenarioContainer extends Collapsible {
    scenario: IdentifierAndNameModel,
    performance: PerformanceReport
}

export interface FeaturesAndScenarios {
    features: FeatureList,
    noFeatureScenarios: HasScenarios
}

export interface FeatureList {
    [key: string]: FeatureContainer
}