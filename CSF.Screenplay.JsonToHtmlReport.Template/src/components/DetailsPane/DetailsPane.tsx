import { RenderableProps } from 'preact';
import { DetailsPaneToggleButton } from './ToggleButton';
import './DetailsPane.scss';
import { MainContentProps } from '../MainContent';

type DetailsPaneRenderableProps = RenderableProps<MainContentProps<any>>

export const DetailsPane = (props : DetailsPaneRenderableProps) => {
    return (
        <aside id="detailsPane" class={props.shared.detailsPaneExpanded ? 'open' : 'closed'}>
            <DetailsPaneToggleButton isOpen={props.shared.detailsPaneExpanded} toggle={() => props.shared.setDetailsPaneExpanded(!props.shared.detailsPaneExpanded)} />
            <div id="detailsContent">
                <h2>Details panel</h2>
                {props.children}
            </div>
        </aside>
    );
}