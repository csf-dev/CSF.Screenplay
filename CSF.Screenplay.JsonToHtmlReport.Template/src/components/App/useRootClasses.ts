import { useEffect } from 'preact/hooks';

export type UserTheme = {
    darkMode: boolean | null;
    compressedMode : boolean;
}

export const useRootClasses : (t : UserTheme) => void = theme => {
    useEffect(() => {
        const rootElement = document.documentElement;
        const classes : string[] = [];
        classes.push(!!theme.darkMode ? 'darkTheme' : theme.darkMode === null ? 'inheritTheme' : 'lightTheme');
        classes.push(theme.compressedMode ? 'compressedLayout' : 'relaxedLayout');
        rootElement.className = classes.join(' ');
    }, [theme]);
}
