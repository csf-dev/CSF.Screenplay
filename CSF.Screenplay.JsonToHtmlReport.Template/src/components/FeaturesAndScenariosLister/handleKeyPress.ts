import { TargetedKeyboardEvent } from "preact";
import { FeaturesAndScenariosContext } from "./FeaturesAndScenariosContext";
import { Collapsible } from "../../ts/ReportModels";

type KeyPressHandler = (e: TargetedKeyboardEvent<HTMLElement>, f: Collapsible[], c: FeaturesAndScenariosContext) => void;

type CollapsibleInfo = {
    item: Collapsible;
    siblings: Collapsible[];
    parent: Collapsible | null;
    index: number;
}

export const Key = Object.freeze({
    ArrowUp: 'ArrowUp',
    ArrowDown: 'ArrowDown',
    ArrowLeft: 'ArrowLeft',
    ArrowRight: 'ArrowRight',
    Home: 'Home',
    End: 'End',
    Space: ' ',
    Enter: 'Enter'
})

export const handleKeyPress: KeyPressHandler = (ev, featuresAndScenarios, context) => {
    let handled = true;
    const {siblings, index, item, parent} = getSelectedItem(context.selectedItemKey, featuresAndScenarios);

    switch(ev.key) {
        case Key.ArrowDown:
            siblings[index + 1] && context.setSelectedItemKey(siblings[index + 1].itemKey);
            break;
        case Key.ArrowUp:
            siblings[index - 1] && context.setSelectedItemKey(siblings[index - 1].itemKey);
            break;
        case Key.Home:
            context.setSelectedItemKey(featuresAndScenarios[0].itemKey);
            break;
        case Key.End:
            context.setSelectedItemKey(featuresAndScenarios.at(-1)!.itemKey);
            break;
        case Key.ArrowRight:
            if(!item.children.length) break;
            else if(context.expandedKeys.has(item.itemKey)) context.setSelectedItemKey(item.children[0].itemKey);
            else context.toggleExpandedByKey(item.itemKey);
            break;
        case Key.ArrowLeft:
            if(context.expandedKeys.has(item.itemKey)) context.toggleExpandedByKey(item.itemKey);
            else if(parent) context.setSelectedItemKey(parent.itemKey);
            break;
        case Key.Space:
        case Key.Enter:
            if(context.selectedItemKey) context.setDetailItemKey(context.selectedItemKey);
            break;
        default:
            handled = false;
    }

    if(handled) ev.preventDefault();
};

const getSelectedItem : (s : string | null, f: Collapsible[]) => CollapsibleInfo = (selectedKey, featuresAndScenarios) => {
    if(!selectedKey) return { siblings: featuresAndScenarios, index: 0, item: featuresAndScenarios[0], parent: null };

    const openList : CollapsibleInfo[] = [...featuresAndScenarios.map((item, idx) => ({item: item, siblings: featuresAndScenarios, index: idx, parent: null}))];
    while(openList.length) {
        const current = openList.shift()!;
        if(current.item.itemKey === selectedKey) return current;
        openList.push(...current.item.children.map((item, idx) => ({item: item, siblings: current.item.children, index: idx, parent: current.item})));
    }

    throw new Error(`No collapsible item found with key ${selectedKey}`);
}