import { ReportableModel } from "../../ts/ReportModels";
import { ScenarioContainer, ScenarioContainerItem } from "../../ts/ScenarioAggregator";

type ExpandableItems = ScenarioContainerItem[] | ScenarioContainerItem | ScenarioContainer | ReportableModel;
type ExpandableItemsWithLevel = { items: ExpandableItems, level: number };

export const getExpandedKeys: (n: number, sc: ScenarioContainerItem[]) => Set<string> = (level, scenarioContainers) => {
    const expanded = new Set<string>();
    let items : ExpandableItemsWithLevel[] = [{ items: scenarioContainers, level: 1 }];

    do
    {
        const currentItems = items.shift()!;
        const children = getChildren(currentItems.items);
        for(const child of children) {
            expanded.add(child.itemKey);
            if(level > currentItems.level) {
                items.push(...children.map(x => ({items: x, level: currentItems.level + 1})));
            }
        }
    }
    while(items.length);

    return expanded;
};

const getChildren = (container : ScenarioContainerItem[] | ScenarioContainerItem | ScenarioContainer | ReportableModel) => {
    if(Array.isArray(container)) return container;
    if(isReportable(container)) return container.Reportables;
    if(isScenarioContainer(container)) return container.performance.Reportables;
    return container.scenarios;
}

function isScenarioContainer(container : ScenarioContainerItem | ScenarioContainer) : container is ScenarioContainer {
    return Object.hasOwn(container, 'performance');
}

function isReportable(container : ScenarioContainerItem | ScenarioContainer | ReportableModel) : container is ReportableModel {
    return Object.hasOwn(container, 'Reportables');
}