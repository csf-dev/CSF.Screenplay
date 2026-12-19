// import { AssetsLister } from '../AssetsLister';
// import { ErrorsLister } from '../ErrorsLister';
// import { PerformablesLister } from '../PerformablesLister';
import { FeaturesAndScenarios, ViewMode } from '../Navigation';
import { getFeaturesAndScenariosProvider } from '../../ts/ScenarioAggregator';
import './MainContent.scss';
import { SharedContentState } from './SharedContentState';
import { MainContentProps } from './MainContentProps';
import { useState } from 'preact/hooks';
import { FeaturesAndScenariosListerContainer } from '../FeaturesAndScenariosLister';

export const MainContentArea = (props : MainContentProps) => {
    const [viewMode, setViewMode] = useState<ViewMode>(FeaturesAndScenarios);
    const [detailsPaneExpanded, setDetailsPaneExpanded] = useState(false);
    const state : SharedContentState = {
        viewMode,
        setViewMode,
        detailsPaneExpanded,
        setDetailsPaneExpanded,
        report: props.report,
        showLitebox: props.showImage,
        darkMode: props.darkMode,
        setDarkMode: props.setDarkMode,
        compressedMode: props.compressedMode,
        setCompressedMode: props.setCompressedMode,
    };
    const mainContent = getMainContent(state);

    return <main id="mainContent" aria-label="The main page content">{mainContent}</main>;
}

const getMainContent = (state : SharedContentState) => {
    const featuresAndScenariosData = getFeaturesAndScenariosProvider().getFeaturesAndScenarios(state.report);
    return <FeaturesAndScenariosListerContainer shared={state} value={featuresAndScenariosData} />
}
