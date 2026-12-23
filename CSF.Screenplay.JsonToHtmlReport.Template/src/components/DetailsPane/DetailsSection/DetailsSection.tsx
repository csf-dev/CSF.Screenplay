import { RenderableProps } from "preact";
import { useState } from "preact/hooks";
import { DetailsSectionProps } from "./DetailsSectionProps";
import { toKeyPressHandler } from "../../../ts";
import './DetailsSection.scss';

export const DetailsSection = (props : RenderableProps<DetailsSectionProps>) => {
    const [expanded, setExpanded] = useState(props.InitiallyExpanded);
    const handler = () => setExpanded(!expanded);

    return (
        <fieldset aria-labelledby={props.Id} class={expanded ? '' : 'collapsed'}>
            <h3 id={props.Id}><div onClick={handler}
                                   onKeyPress={toKeyPressHandler(handler)}
                                   tabIndex={0}
                                   role="button"
                                   aria-label="The name of this details section">{props.Heading}</div></h3>
            {expanded ? props.children : null}
        </fieldset>
    )
}

