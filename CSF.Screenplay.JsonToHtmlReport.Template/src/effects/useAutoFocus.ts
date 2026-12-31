import { RefObject } from "preact";
import { useEffect } from "preact/hooks";

export const useAutoFocus : (r : RefObject<HTMLElement | null>, f : boolean) => void = (ref, hasFocus) => {
    useEffect(() => {
        const element = ref.current;
        if(!hasFocus || !element) return;

        const treeElement = element.closest('[role="tree"]');
        if(!treeElement?.contains(document.activeElement) || document.activeElement === element) return;

        element.focus();
    }, [hasFocus]);
}