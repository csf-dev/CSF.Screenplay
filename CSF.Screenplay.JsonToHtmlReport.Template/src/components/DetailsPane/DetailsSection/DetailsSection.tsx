import { RenderableProps } from "preact";
import { useState } from "preact/hooks";
import { DetailsSectionProps } from "./DetailsSectionProps";

export const DetailsSection = (props : RenderableProps<DetailsSectionProps>) => {
    const [expanded, setExpanded] = useState(props.InitiallyExpanded);

    return (
        <section aria-labelledby={props.Id} aria-expanded={expanded} class={expanded ? '' : 'collapsed'}>
            <h3 id={props.Id} onClick={() => setExpanded(!expanded)}>{props.Heading}</h3>
            {expanded ? props.children : null}
        </section>
    )
}

