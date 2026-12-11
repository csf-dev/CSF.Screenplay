import { KeyboardEventHandler } from "preact";

export const toKeyPressHandler : <T extends EventTarget>(h : () => void) => KeyboardEventHandler<T> = handler => ev => {
    switch(ev.code)
    {
    case 'Space':
    case 'Enter':
        handler();
        ev.preventDefault();        
        return;
    default:
        return;
    }
};
