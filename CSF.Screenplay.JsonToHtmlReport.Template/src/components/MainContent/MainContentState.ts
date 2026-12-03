import { ScreenplayReport } from "../../ts/ReportLoader";
import { ViewMode } from "../Navigation";


export type MainContentState = {
    viewMode: ViewMode;
    setViewMode: (viewMode: ViewMode) => void;
    detailsPaneExpanded: boolean;
    setDetailsPaneExpanded: (expanded: boolean) => void;
    report: ScreenplayReport;
};
