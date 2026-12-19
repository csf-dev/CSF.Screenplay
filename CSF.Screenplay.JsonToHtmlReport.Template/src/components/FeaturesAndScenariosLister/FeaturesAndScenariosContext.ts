import { ScenarioFilterSetting } from "./ScenarioFilterSetting";

export type FeaturesAndScenariosContext = {
    selectedReportableKey: string | null;
    setSelectedReportableKey(key: string): void;
    expandedKeys: Set<string>;
    expandByKey(key: string): void;
    collapseByKey(key: string): void;
    toggleExpandedByKey(key: string): void;
    collapseAll(): void;
    expandToLevel(level : number): void;
    setScenarioFilter(setting : ScenarioFilterSetting): void;
    scenarioFilter: ScenarioFilterSetting;
};
