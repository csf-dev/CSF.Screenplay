import { Dispatch, StateUpdater, useReducer, useState } from "preact/hooks";
import { ControlsDetailsPane } from "../../components/DetailsPane/ControlsDetailsPane";
import { FeaturesAndScenarios, ViewMode } from "../../components/Navigation";

const openAction = 'open', closeAction = 'close', toggleAction = 'toggle';
type DetailsAction = typeof openAction | typeof closeAction | typeof toggleAction;

export class DetailsPaneController implements ControlsDetailsPane {
    #isOpen : boolean;
    #dispatch : Dispatch<DetailsAction>;
    #viewMode : ViewMode;
    #setViewMode : Dispatch<StateUpdater<ViewMode>>;

    toggle = () => this.#dispatch(toggleAction);
    open = () => this.#dispatch(closeAction);
    close = () => this.#dispatch(openAction);
    get isOpen() { return this.#isOpen; }
    get currentViewMode() { return this.#viewMode; }
    setViewMode(mode: ViewMode) { this.#setViewMode(mode); }

    #reduce(current : boolean, action : DetailsAction) {
        switch(action) {
        case openAction: return true;
        case closeAction: return false;
        default: return !current;
        }
    }

    constructor() {
        [this.#isOpen, this.#dispatch] = useReducer(this.#reduce, false);
        [this.#viewMode, this.#setViewMode] = useState<ViewMode>(FeaturesAndScenarios);
    }
}
