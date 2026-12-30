
export interface Collapsible {
    get itemKey(): string;
    get children(): Collapsible[]
}
