import { Dispatch, useReducer } from "preact/hooks";
import { ControlsDetailsPane, HasDetailsPaneState } from "./ControlsDetailsPane";

const openAction = 'open', closeAction = 'close', toggleAction = 'toggle';
type DetailsAction = typeof openAction | typeof closeAction | typeof toggleAction;

export class DetailsPaneController implements ControlsDetailsPane, HasDetailsPaneState {
    #isOpen : boolean;
    #dispatch : Dispatch<DetailsAction>;

    toggle = () => this.#dispatch(toggleAction);
    open = () => this.#dispatch(closeAction);
    close = () => this.#dispatch(openAction);
    get isOpen() { return this.#isOpen; }

    #reduce(current : boolean, action : DetailsAction) {
        switch(action) {
        case openAction: return true;
        case closeAction: return false;
        default: return !current;
        }
    }

    constructor() {
        [this.#isOpen, this.#dispatch] = useReducer(this.#reduce, false);
    }
}
