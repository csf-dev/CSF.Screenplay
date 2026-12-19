import { FeaturesAndScenariosContext } from "./FeaturesAndScenariosContext";
import { useState } from "preact/hooks";
import { allScenarios,ScenarioFilterSetting } from "./ScenarioFilterSetting";
import { ScenarioContainerItem } from "../../ts/ScenarioAggregator";
import { getExpandedKeys } from './getExpandedKeys';

export const getFeaturesAndScenariosContext : (sc: ScenarioContainerItem[]) => FeaturesAndScenariosContext = (scenarioContainers) => {
    const [selectedReportableKey, setSelectedReportableKey] = useState<string|null>(null);
    const [expandedKeys,setExpandedKeys] = useState(new Set<string>());
    const [scenarioFilter, setScenarioFilter] = useState<ScenarioFilterSetting>(allScenarios);

    return {
        selectedReportableKey,
        setSelectedReportableKey,
        expandedKeys,
        scenarioFilter,
        setScenarioFilter,
        expandByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            copy.add(k);
            return copy;
        }),
        collapseByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            copy.delete(k);
            return copy;
        }),
        toggleExpandedByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            if(copy.has(k)) copy.delete(k);
            else copy.add(k);
            return copy;
        }),
        collapseAll: () => setExpandedKeys(new Set<string>()),
        expandToLevel: level => setExpandedKeys(getExpandedKeys(level, scenarioContainers)),
    }
}

