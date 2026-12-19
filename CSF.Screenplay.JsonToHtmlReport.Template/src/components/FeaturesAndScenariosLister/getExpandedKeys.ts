import { ScenarioContainerItem } from "../../ts/ScenarioAggregator";

export const getExpandedKeys: (n: number, sc: ScenarioContainerItem[]) => Set<string> = (level, scenarioContainers) => {
    const expanded = new Set<string>();

    if (level >= 1) {
        for (const container of scenarioContainers) {
            expanded.add(container.itemKey);

            if (level >= 2) {
                for (const scenario of container.scenarios) {
                    expanded.add(scenario.itemKey);

                    if (level >= 3) {
                        for (const reportable of scenario.performance.Reportables) {
                            expanded.add(reportable.itemKey);
                        }
                    }
                }
            }
        }
    }

    return expanded;
};
