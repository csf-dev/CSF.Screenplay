import { ImageInfo, ShowsImages } from "../../ts/Assets";
import { Litebox } from "./Litebox";

export const LiteboxContainer = (props : ShowsImages) => {
    if(!props.isActive) return null;

    const lbProps = {
        active: props.isActive,
        image: props.image!,
        downloadClicked: () => download(props.image!),
        closeClicked: () => props.onClose()
    };
    return Litebox(lbProps);
}

const download = (image : ImageInfo) => {
    const hyperLink = document.createElement('a');
    hyperLink.href = image.url;
    hyperLink.download = image.filename;
    hyperLink.click();
}