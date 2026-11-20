import { ImageInfo, imageProvider } from "../../ts/Assets";
import { Litebox } from "./Litebox";

export const LiteboxContainer = () => {
    if(!imageProvider.isActive) return null;

    const lbProps = {
        active: imageProvider.isActive,
        image: imageProvider.image!,
        downloadClicked: () => download(imageProvider.image!),
        closeClicked: () => imageProvider.onClose()
    };
    return Litebox(lbProps);
}

const download = (image : ImageInfo) => {
    const hyperLink = document.createElement('a');
    hyperLink.href = image.url;
    hyperLink.download = image.filename;
    hyperLink.click();
}