import { PerformableAsset } from "../ReportLoader";
import { v4 as uuid } from "uuid";

/**
 * A list of image MIME types which browsers can display natively.
 */
const imageTypes = new Set<string>([
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/avif',
    'image/bmp',
    'image/x-icon',
    'image/vnd.microsoft.icon'
]);

export class AugmentedPerformableAsset {
    readonly #asset: PerformableAsset;
    #blob : Blob | null;
    #objectUrl : string | null;
    readonly #key : string;

    get ContentType() { return this.#asset.ContentType; }
    get isImageType() { return imageTypes.has(this.ContentType); }
    get Path() { return this.#asset.Path; }
    get Data() { return this.#asset.Data; }
    get hasData() { return !!this.#asset.Data; }
    get Name() { return this.#asset.Name; }
    get Summary() { return this.#asset.Summary; }
    get itemKey() { return this.#key; }

    getUrl() {
        if(!this.hasData) return this.Path;
        if(this.#objectUrl) return this.#objectUrl;

        const bytes = this.#getBytes();
        this.#blob = new Blob([bytes], { type: this.ContentType });
        this.#objectUrl = URL.createObjectURL(this.#blob);
        return this.#objectUrl;
    }

    revokeUrl() {
        if(!this.#objectUrl) return;
        URL.revokeObjectURL(this.#objectUrl);
        this.#objectUrl = null;
        this.#blob = null;
    }

    #getBytes() {
        const binaryData = atob(this.#asset.Data!);
        const buffer = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
            buffer[i] = binaryData.codePointAt(i)!;
        }
        return buffer;
    }

    constructor(asset: PerformableAsset) {
        this.#asset = asset;
        this.#blob = null;
        this.#objectUrl = null;
        this.#key = uuid();
    }
}
