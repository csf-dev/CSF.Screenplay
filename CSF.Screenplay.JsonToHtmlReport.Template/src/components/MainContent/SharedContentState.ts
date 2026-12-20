import { PerformableAsset, ScreenplayReport } from "../../ts/ReportModels";
import { ViewMode } from "../Navigation";

export type SharedContentState = {
    viewMode: ViewMode;
    setViewMode: (viewMode: ViewMode) => void;
    detailsPaneExpanded: boolean;
    setDetailsPaneExpanded: (expanded: boolean) => void;
    showLitebox: (img : PerformableAsset) => void;
    report: ScreenplayReport;
    darkMode: boolean | null;
    setDarkMode: (m : boolean | null) => void;
    compressedMode: boolean;
    setCompressedMode: (m : boolean) => void;
    showHiddenPerformables: boolean;
    setShowHiddenPerformables: (m : boolean) => void;
};
