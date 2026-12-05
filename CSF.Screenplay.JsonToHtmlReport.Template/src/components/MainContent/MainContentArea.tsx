import { AssetsLister } from '../AssetsLister';
import { ErrorsLister } from '../ErrorsLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import { FeaturesAndScenarios, Assets, Errors, Performables, ViewMode } from '../Navigation';
import { PerformablesLister } from '../PerformablesLister';
import { getFeaturesAndScenariosProvider } from '../../ts/FeaturesAndScenarios';
import './MainContent.scss';
import { getMainContentState } from './getMainContentState';
import { SharedContentState } from './SharedContentState';
import { MainContentProps } from './MainContentProps';

export const MainContentArea = (props : MainContentProps) => {
    const state = getMainContentState(props);
    
    const mainContent = getMainContent(state);
    return (
        <main id="mainContent">
            {mainContent}
        </main>);
}

const getMainContent = (state : SharedContentState) => {
    switch(state.viewMode)
    {
    case FeaturesAndScenarios:
        var provider = getFeaturesAndScenariosProvider();
        return <FeaturesAndScenariosLister shared={state} value={provider.getFeaturesAndScenarios(state.report)} />
    case Assets:
        return (<AssetsLister />);
    case Errors:
        return (<ErrorsLister />);
    case Performables:
        return (<PerformablesLister />);
    default:
        throw new Error(`Unexpected view mode: ${state.viewMode}`);
    }
}
