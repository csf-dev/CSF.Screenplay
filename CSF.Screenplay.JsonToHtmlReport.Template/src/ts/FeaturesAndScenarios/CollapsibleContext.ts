import { Dispatch, useReducer } from "preact/hooks";
import { Collapsible } from "./FeaturesAndScenariosModels"

export interface ControlsCollapsing {
    isExpanded(item : Collapsible) : boolean,
    toggleExpanded(item : Collapsible) : void,
}

type CollapsibleAction = { type: string, key: string };

export class CollapsibleContext implements ControlsCollapsing {
    #value : Set<string>;
    #updateValue : Dispatch<CollapsibleAction>;

    isExpanded(item: Collapsible): boolean {
        return this.#value.has(item.itemKey);
    }

    toggleExpanded(item: Collapsible): void {
        this.#updateValue({type: 'toggle', key: item.itemKey});
    }

    #reduce(current : Set<string>, action : CollapsibleAction) {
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
        [this.#value, this.#updateValue] = useReducer(this.#reduce, new Set<string>());
    }
}