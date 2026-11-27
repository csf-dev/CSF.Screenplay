import './DetailsPaneToggleButton.scss';
import { DetailsPaneToggleButtonProps } from './DetailsPaneToggleButtonProps';

export const DetailsPaneToggleButton = (props : DetailsPaneToggleButtonProps) => {
    const
        action = props.isOpen ? 'Close' : 'Open',
        message = `${action} the details panel`;
    return (
        <button class="toggleButton" title={message}
                aria-expanded={props.isOpen ? true : false} aria-controls="detailsPane"
                onClick={() => props.toggle()}><i>{action}</i></button>
    );
}