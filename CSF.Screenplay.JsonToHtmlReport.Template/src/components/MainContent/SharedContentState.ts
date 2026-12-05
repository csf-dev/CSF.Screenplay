import { PerformableAsset, ScreenplayReport } from "../../ts/AugmentedScreenplayReport";
import { ViewMode } from "../Navigation";


export type SharedContentState = {
    viewMode: ViewMode;
    setViewMode: (viewMode: ViewMode) => void;
    detailsPaneExpanded: boolean;
    setDetailsPaneExpanded: (expanded: boolean) => void;
    showLitebox: (img : PerformableAsset) => void;
    report: ScreenplayReport;
};
