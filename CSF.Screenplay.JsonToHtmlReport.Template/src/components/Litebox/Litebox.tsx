import { LiteboxProps } from "./LiteboxProps";
import classes from './Litebox.module.scss';
import '../../scss/_utilities.scss';

export const Litebox = (props : LiteboxProps) => {
    const maskClass = props.active ? `${classes.mask} visible` : classes.mask;

    return (
        <div className={maskClass}>
            <div className={classes.litebox}>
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