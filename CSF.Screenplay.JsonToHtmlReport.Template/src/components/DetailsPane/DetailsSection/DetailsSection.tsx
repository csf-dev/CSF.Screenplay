import { RenderableProps } from "preact";
import { useState } from "preact/hooks";
import { DetailsSectionProps } from "./DetailsSectionProps";

export const DetailsSection = (props : RenderableProps<DetailsSectionProps>) => {
    const [expanded, setExpanded] = useState(props.InitiallyExpanded);

    return (
        <fieldset aria-labelledby={props.Id} class={expanded ? '' : 'collapsed'}>
            <h3 id={props.Id}><div onClick={() => setExpanded(!expanded)}>{props.Heading}</div></h3>
            {expanded ? props.children : null}
        </fieldset>
    )
}

