import { MainContentState } from "./MainContentState"

export type MainContentProps<T extends {}> = {
    value : T,
    shared : MainContentState
}