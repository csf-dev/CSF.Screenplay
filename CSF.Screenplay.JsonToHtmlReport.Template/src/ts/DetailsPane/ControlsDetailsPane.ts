export interface ControlsDetailsPane {
    toggle : () => void,
    open : () => void,
    close : () => void,
}

export interface HasDetailsPaneState {
    get isOpen() : boolean,
}

