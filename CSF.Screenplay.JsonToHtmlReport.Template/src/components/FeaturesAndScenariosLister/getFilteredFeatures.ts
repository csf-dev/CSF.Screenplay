import { failedOutcome, successOutcome, completedOutcome } from "../../ts/ReportLoader";
import { ScenarioContainerItem } from "../../ts/ScenarioAggregator";
import { allScenarios, onlyFailingScenarios, onlySuccessfulScenarios, ScenarioFilterSetting } from "./ScenarioFilterSetting";


export const getFilteredFeatures: (fi: ScenarioFilterSetting, fe: ScenarioContainerItem[]) => ScenarioContainerItem[] = (filter, features) => {
    return features.filter(getFilterPredicate(filter));
};

const getFilterPredicate = (filter: ScenarioFilterSetting) => (value: ScenarioContainerItem) => {
    if (filter == allScenarios) return true;
    if (filter == onlyFailingScenarios)
        return value.scenarios.some(s => s.performance.Outcome == failedOutcome);
    if (filter == onlySuccessfulScenarios)
        return value.scenarios.some(s => s.performance.Outcome == successOutcome || s.performance.Outcome == completedOutcome);

    return false;
};

