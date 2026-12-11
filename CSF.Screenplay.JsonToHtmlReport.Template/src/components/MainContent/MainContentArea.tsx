// import { AssetsLister } from '../AssetsLister';
// import { ErrorsLister } from '../ErrorsLister';
// import { PerformablesLister } from '../PerformablesLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import { FeaturesAndScenarios, ViewMode } from '../Navigation';
import { getFeaturesAndScenariosProvider } from '../../ts/ScenarioAggregator';
import './MainContent.scss';
import { SharedContentState } from './SharedContentState';
import { MainContentProps } from './MainContentProps';
import { useState } from 'preact/hooks';

export const MainContentArea = (props : MainContentProps) => {
    const [viewMode, setViewMode] = useState<ViewMode>(FeaturesAndScenarios);
    const [detailsPaneExpanded, setDetailsPaneExpanded] = useState(false);
    const state : SharedContentState = {
        viewMode,
        setViewMode,
        detailsPaneExpanded,
        setDetailsPaneExpanded,
        report: props.report,
        showLitebox: props.showImage
    };
    const mainContent = getMainContent(state);

    return <main id="mainContent" aria-label="The main page content">{mainContent}</main>;
}

const getMainContent = (state : SharedContentState) => {
    const featuresAndScenariosData = getFeaturesAndScenariosProvider().getFeaturesAndScenarios(state.report);
    return <FeaturesAndScenariosLister shared={state} value={featuresAndScenariosData} />
}
