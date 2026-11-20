import { Dispatch, StateUpdater, useState } from "preact/hooks";
import { PerformableAsset } from "../Models";
import { ShowsImages } from "./ShowsImages";
import { ImageInfo } from "./ImageInfo";

type ImageProviderState = { asset: ImageInfo | null, active: boolean, isBlobUrl : boolean }

export class ImageProvider implements ShowsImages {
    #state : ImageProviderState;
    #setState : Dispatch<StateUpdater<ImageProviderState>>;

    get isActive() { return this.#state.active; }

    get image() { return this.#state.asset; }

    show(asset : PerformableAsset) {
        const usesBlobUrl = !!asset.Data;
        const url = usesBlobUrl ? getBlobUrl(asset) : asset.Path;
        this.#setState({active: true, asset: { url, filename: asset.Name, summary: asset.Summary }, isBlobUrl: usesBlobUrl });
    }

    onClose() {
        if(this.#state.isBlobUrl)
            URL.revokeObjectURL(this.#state.asset!.url);
        this.#setState({active: false, asset: null, isBlobUrl: false});
    }

    constructor() {
        const [state, setState] = useState<ImageProviderState>({asset: null, active: false, isBlobUrl: false});
        this.#state = state;
        this.#setState = setState;
    }
}

export const getImageProvider : () => ShowsImages = () => {
    return new ImageProvider();
}

const getBlobUrl = (asset : PerformableAsset) => {
    const dataBytes = Buffer.from(asset.Data, 'base64');
    const blob = new Blob([dataBytes], { type: asset.ContentType });
    return URL.createObjectURL(blob);
}
