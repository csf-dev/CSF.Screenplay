import { ScenarioFilterSetting } from "./ScenarioFilterSetting";

export type FeaturesAndScenariosContext = HasSelectedItem
                                          & HasDetailItem
                                          & HasExpandedItems
                                          & HasScenarioFilter;

export interface HasSelectedItem {
    selectedItemKey: string | null;
    setSelectedItemKey(key: string): void;
}

export interface HasDetailItem {
    detailItemKey: string | null;
    setDetailItemKey(key: string): void;
}

export interface HasExpandedItems {
    expandedKeys: Set<string>;
    expandByKey(key: string): void;
    collapseByKey(key: string): void;
    toggleExpandedByKey(key: string): void;
    collapseAll(): void;
    expandToLevel(level : number): void;
}

export interface HasScenarioFilter {
    setScenarioFilter(setting : ScenarioFilterSetting): void;
    scenarioFilter: ScenarioFilterSetting;
}