import { useState } from "preact/hooks";
import { FeaturesAndScenarios, ViewMode } from "../Navigation";
import { ScreenplayReport } from "../../ts/ReportLoader";
import { MainContentState } from "./MainContentState";

export const getMainContentState : (r : ScreenplayReport) => MainContentState = (report : ScreenplayReport) => {
    const [viewMode, setViewMode] = useState<ViewMode>(FeaturesAndScenarios);
    const [detailsPaneExpanded, setDetailsPaneExpanded] = useState(false);
    return {viewMode, setViewMode, detailsPaneExpanded, setDetailsPaneExpanded, report};
}

