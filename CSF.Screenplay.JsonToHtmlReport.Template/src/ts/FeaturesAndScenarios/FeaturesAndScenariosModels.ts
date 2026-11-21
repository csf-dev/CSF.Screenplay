import { IdentifierAndNameModel, PerformanceReport } from "../ReportLoader/ScreenplayReport"

export interface HasScenarios {
    scenarios: ScenarioContainer[]
}

export interface FeatureContainer extends HasScenarios {
    feature: IdentifierAndNameModel,
}

export type ScenarioContainerItem = (HasScenarios | FeatureContainer);

export interface ScenarioContainer {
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