import { RenderableProps } from 'preact';
import { DetailsPaneToggleButton } from './ToggleButton';
import './DetailsPane.scss';
import { ContentProps } from '../MainContent';
import { GlobalDetails } from './GlobalDetails';

type DetailsPaneRenderableProps = RenderableProps<ContentProps<any>>

export const DetailsPane = (props : DetailsPaneRenderableProps) => {
    const isExpanded = props.shared.detailsPaneExpanded
    return (
        <div id="detailsPane" role="menu" class={isExpanded ? 'open' : 'closed'} aria-labelledby="detailsPanelHeading">
            <DetailsPaneToggleButton isOpen={isExpanded} toggle={() => props.shared.setDetailsPaneExpanded(!isExpanded)} />
            <div id="detailsContent">
                <h2 id="detailsPanelHeading">Details panel</h2>
                <GlobalDetails shared={props.shared} value={null} />
                {props.children}
            </div>
        </div>
    );
}