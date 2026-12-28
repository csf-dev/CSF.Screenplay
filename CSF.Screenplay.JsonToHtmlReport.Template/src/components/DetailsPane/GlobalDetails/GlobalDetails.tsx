import { TargetedEvent } from 'preact';
import { ContentProps } from '../../MainContent';
import { DetailsSection } from '../DetailsSection';

export const GlobalDetails = (props : ContentProps<any>) => {
    const changeColourScheme = (ev : TargetedEvent<HTMLSelectElement, Event>) => {
        const scheme = (ev.target as HTMLSelectElement).value;
        if(scheme == 'system') props.shared.setDarkMode(null);
        else if(scheme == 'light') props.shared.setDarkMode(false);
        else if(scheme == 'dark') props.shared.setDarkMode(true);
    };

    const changeLayout = (ev : TargetedEvent<HTMLSelectElement, Event>) => {
        const scheme = (ev.target as HTMLSelectElement).value;
        if(scheme == 'relaxed') props.shared.setCompressedMode(false);
        else if(scheme == 'compact') props.shared.setCompressedMode(true);
    };

    return (
        <DetailsSection Heading="Global" Id="globalDetails" InitiallyExpanded={false}>
            <div class="field">
                <label htmlFor="colorScheme">Colour scheme</label>
                <select id="colorScheme" onChange={changeColourScheme}>
                    <option value="system" selected={props.shared.darkMode === null}>Use system scheme</option>
                    <option value="light" selected={props.shared.darkMode === false}>Light mode</option>
                    <option value="dark" selected={props.shared.darkMode === true}>Dark mode</option>
                </select>
            </div>
            <div class="field">
                <label htmlFor="layoutScheme">Layout</label>
                <select id="layoutScheme" onChange={changeLayout}>
                    <option value="relaxed" selected={props.shared.compressedMode === false}>Relaxed</option>
                    <option value="compact" selected={props.shared.compressedMode === true}>Compact</option>
                </select>
            </div>
        </DetailsSection>
    );
}