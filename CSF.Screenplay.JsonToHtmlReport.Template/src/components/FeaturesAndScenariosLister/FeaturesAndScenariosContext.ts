import { ScenarioFilterSetting } from "./ScenarioFilterSetting";

export type FeaturesAndScenariosContext = {
    selectedItemKey: string | null;
    setSelectedItemKey(key: string): void;
    detailItemKey: string | null;
    setDetailItemKey(key: string): void;
    expandedKeys: Set<string>;
    expandByKey(key: string): void;
    collapseByKey(key: string): void;
    toggleExpandedByKey(key: string): void;
    collapseAll(): void;
    expandToLevel(level : number): void;
    setScenarioFilter(setting : ScenarioFilterSetting): void;
    scenarioFilter: ScenarioFilterSetting;
};
