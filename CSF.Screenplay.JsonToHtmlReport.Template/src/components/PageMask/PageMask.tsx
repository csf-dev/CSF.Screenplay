import { RenderableProps } from 'preact';
import './PageMask.scss';

export const PageMask = (props : RenderableProps<{}>) => {
    return (
        <div class="mask">{props.children}</div>
    );
}