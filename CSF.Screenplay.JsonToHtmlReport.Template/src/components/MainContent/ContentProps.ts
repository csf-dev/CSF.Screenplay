import { SharedContentState } from "./SharedContentState"

export type ContentProps<T extends {}> = {
    value : T,
    shared : SharedContentState
}