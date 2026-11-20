import { ImageInfo } from "../../ts/Assets/ImageInfo"

export type LiteboxProps = {
    active : boolean,
    image : ImageInfo
    downloadClicked: () => void,
    closeClicked: () => void
}
