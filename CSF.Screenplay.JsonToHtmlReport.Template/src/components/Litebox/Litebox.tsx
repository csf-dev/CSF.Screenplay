import { LiteboxProps } from "./LiteboxProps";
import './Litebox.scss';

export const Litebox = (props : LiteboxProps) => {
    const maskClass = props.active ? 'mask visible' : 'mask';

    return (
        <div class={maskClass}>
            <div class="litebox">
                <fieldset class="controls">
                    <button class="download" title="Download" onClick={() => props.downloadClicked()}><i>Download</i></button>
                    <button class="close" title="Close" onClick={() => props.closeClicked()}><i>Close</i></button>
                </fieldset>
                <img alt="" class="content" src={props.image.url} title={props.image.filename} />
                <p class="summary">{props.image.summary}</p>
            </div>
        </div>
    );
}