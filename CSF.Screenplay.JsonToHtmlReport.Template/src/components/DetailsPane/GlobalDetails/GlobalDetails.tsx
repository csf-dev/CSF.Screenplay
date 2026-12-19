import { ContentProps } from '../../MainContent';
import { DetailsSection } from '../DetailsSection';

export const GlobalDetails = (props : ContentProps<any>) => {
    return (
        <DetailsSection Heading="Global" Id="globalDetails" InitiallyExpanded={false}>
            <h4>Color scheme</h4>
            <label htmlFor="systemContrast">Use system scheme</label>
            <input name="colorScheme" type="radio" id="systemContrast" onClick={() => props.shared.setDarkMode(null)} checked={props.shared.darkMode === null} />
            <label htmlFor="darkScheme">Dark mode</label>
            <input name="colorScheme" type="radio" id="darkScheme" onClick={() => props.shared.setDarkMode(true)} checked={props.shared.darkMode === true} />
            <label htmlFor="lightScheme">Light mode</label>
            <input name="colorScheme" type="radio" id="lightScheme"  onClick={() => props.shared.setDarkMode(false)} checked={props.shared.darkMode === false} />
            <h4>Layout</h4>
            <label htmlFor="relaxedLayout">Relaxed</label>
            <input name="layoutScheme" type="radio" id="relaxedLayout" onClick={() => props.shared.setCompressedMode(false)} checked={!props.shared.compressedMode} />
            <label htmlFor="compactLayout">Compact</label>
            <input name="layoutScheme" type="radio" id="compactLayout" onClick={() => props.shared.setCompressedMode(true)} checked={props.shared.compressedMode} />
        </DetailsSection>
    );
}