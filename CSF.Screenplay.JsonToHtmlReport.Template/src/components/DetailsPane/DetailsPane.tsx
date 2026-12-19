import { RenderableProps } from 'preact';
import { DetailsPaneToggleButton } from './ToggleButton';
import './DetailsPane.scss';
import { ContentProps } from '../MainContent';

type DetailsPaneRenderableProps = RenderableProps<ContentProps<any>>

export const DetailsPane = (props : DetailsPaneRenderableProps) => {
    const isExpanded = props.shared.detailsPaneExpanded
    return (
        <div id="detailsPane" role="menu" aria-expanded={isExpanded} class={isExpanded ? 'open' : 'closed'}>
            <DetailsPaneToggleButton isOpen={isExpanded} toggle={() => props.shared.setDetailsPaneExpanded(!isExpanded)} />
            <div id="detailsContent">
                <h2>Details panel</h2>
                {props.children}
            </div>
        </div>
    );
}