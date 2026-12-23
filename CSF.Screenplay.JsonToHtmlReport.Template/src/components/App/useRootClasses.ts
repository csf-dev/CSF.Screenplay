import { useEffect } from 'preact/hooks';

export type UserTheme = {
    darkMode: boolean | null;
    compressedMode : boolean;
}

const themes = new Map<boolean|null,string>([
    [null, 'inheritTheme'],
    [true, 'darkTheme'],
    [false, 'lightTheme'],
]);

const layouts = new Map<boolean,string>([
    [true, 'compressedLayout'],
    [false, 'relaxedLayout'],
]);

export const useRootClasses : (t : UserTheme) => void = theme => {
    useEffect(() => {
        const rootElement = document.documentElement;
        rootElement.className = [
            themes.get(theme.darkMode),
            layouts.get(theme.compressedMode)
        ].join(' ');
    }, [theme]);
}
