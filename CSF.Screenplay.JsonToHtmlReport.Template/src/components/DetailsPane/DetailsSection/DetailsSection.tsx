import { RenderableProps } from "preact";
import { useState } from "preact/hooks";
import { DetailsSectionProps } from "./DetailsSectionProps";

export const DetailsSection = (props : RenderableProps<DetailsSectionProps>) => {
    const [expanded, setExpanded] = useState(props.InitiallyExpanded);

    return (
        <section aria-labelledby={props.Id} role="group" aria-expanded={expanded} class={expanded ? '' : 'collapsed'}>
            <h3 id={props.Id}><div onClick={() => setExpanded(!expanded)}>{props.Heading}</div></h3>
            {expanded ? props.children : null}
        </section>
    )
}

