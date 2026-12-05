import { useState } from "preact/hooks";
import { FeaturesAndScenarios, ViewMode } from "../Navigation";
import { SharedContentState } from "./SharedContentState";
import { MainContentProps } from "./MainContentProps";

export const getMainContentState : (p : MainContentProps) => SharedContentState = (props) => {
    const [viewMode, setViewMode] = useState<ViewMode>(FeaturesAndScenarios);
    const [detailsPaneExpanded, setDetailsPaneExpanded] = useState(false);
    return {viewMode, setViewMode, detailsPaneExpanded, setDetailsPaneExpanded, report: props.report!, showLitebox: props.showImage};
}

