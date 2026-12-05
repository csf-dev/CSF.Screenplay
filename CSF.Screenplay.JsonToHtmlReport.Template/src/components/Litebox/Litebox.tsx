import { LiteboxProps } from "./LiteboxProps";
import './Litebox.scss';
import { PerformableAsset } from "../../ts/AugmentedScreenplayReport";

export const Litebox = (props : LiteboxProps) => {
    return (
        <div class="litebox">
            <fieldset class="controls">
                <button class="download" title="Download" onClick={downloadImage(props.selectedImage)}><i>Download</i></button>
                <button class="close" title="Close" onClick={() => props.close()}><i>Close</i></button>
            </fieldset>
            <img alt="" class="content" src={props.selectedImage.getUrl()} title={props.selectedImage.Name} />
            <p class="summary">{props.selectedImage.Summary}</p>
        </div>
    );
}

const downloadImage : (i: PerformableAsset) => (e : MouseEvent) => void = (image) => {
    return ev => {
        const hyperLink = document.createElement('a');
        hyperLink.href = image.getUrl();
        hyperLink.download = image.Name;
        hyperLink.click();
        ev.preventDefault();
    }
}