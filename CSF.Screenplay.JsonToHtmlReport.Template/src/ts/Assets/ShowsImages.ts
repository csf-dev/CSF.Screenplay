import { PerformableAsset } from "../Models";
import { ImageInfo } from "./ImageInfo";


export interface ShowsImages {
    get isActive(): boolean;
    get image(): ImageInfo | null;
    show(asset: PerformableAsset): void;
    onClose(): void;
}
