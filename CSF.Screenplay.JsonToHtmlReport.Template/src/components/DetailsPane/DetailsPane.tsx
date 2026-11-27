import { RenderableProps } from 'preact';
import { DetailsPaneToggleButton } from './ToggleButton';
import './DetailsPane.scss';
import { useContext } from 'preact/hooks';
import { DetailsPaneControls } from '../MainContent';

type DetailsPaneProps = RenderableProps<{}>

export const DetailsPane = (props : DetailsPaneProps) => {
    const controller = useContext(DetailsPaneControls);
    return (
        <aside id="detailsPane" class={controller.isOpen ? 'open' : 'closed'}>
            <DetailsPaneToggleButton isOpen={controller.isOpen} toggle={controller.toggle} />
            <div id="detailsContent">
                <h2>Details panel</h2>
                {props.children}
            </div>
        </aside>
    );
}