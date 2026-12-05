import { Dispatch, StateUpdater, useReducer, useState } from "preact/hooks";
import { Collapsible } from "../AugmentedScreenplayReport/Collapsible";

export interface HasContextForFeaturesAndScenarios {
    get selectedReportableKey() : string | null,
    select(key : string) : void,
    deselect() : void,
    isExpanded(item : Collapsible) : boolean,
    toggleExpanded(item : Collapsible) : void,
}

type CollapsibleAction = { type: string, key: string };

export class FeaturesAndScenariosContext implements HasContextForFeaturesAndScenarios {
    #expandedValue : Set<string>;
    #updateExpanded : Dispatch<CollapsibleAction>;
    #selectedReportableKeyValue : string | null;
    #updateSelectedReportableKey : Dispatch<StateUpdater<string | null>>

    isExpanded(item: Collapsible): boolean {
        return this.#expandedValue.has(item.itemKey);
    }

    toggleExpanded(item: Collapsible): void {
        this.#updateExpanded({type: 'toggle', key: item.itemKey});
    }

    get selectedReportableKey() { return this.#selectedReportableKeyValue; }

    select(key: string): void {
        this.#updateSelectedReportableKey(key);
    }

    deselect(): void {
        this.#updateSelectedReportableKey(null);
    }

    #reduceExpanded(current : Set<string>, action : CollapsibleAction) {
        const output = new Set<string>(current);
        switch(action.type) {
            case 'toggle':
                if(output.has(action.key)) output.delete(action.key);
                else output.add(action.key);
                break;
            case 'expand':
                output.add(action.key);
                break;
            case 'collapse':
                output.delete(action.key);
                break;
            default:
                throw new Error('Unexpected action');
        }
        return output;
    }

    constructor() {
        [this.#expandedValue, this.#updateExpanded] = useReducer(this.#reduceExpanded, new Set<string>());
        [this.#selectedReportableKeyValue, this.#updateSelectedReportableKey] = useState<string | null>(null);
    }
}