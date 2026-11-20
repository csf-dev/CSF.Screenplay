import { ViewMode } from "./ViewMode"

export type NavigationItemType = {
    viewMode : ViewMode,
    label : string,
    summary : string,
    isActive? : boolean
}