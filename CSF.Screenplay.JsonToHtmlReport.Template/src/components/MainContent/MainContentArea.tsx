import { AssetsLister } from '../AssetsLister';
import { ErrorsLister } from '../ErrorsLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import { FeaturesAndScenarios, Assets, Errors, Performables, ViewMode } from '../Navigation';
import { PerformablesLister } from '../PerformablesLister';
import { AppProps } from '../App';
import { getFeaturesAndScenariosProvider } from '../../ts/FeaturesAndScenarios';
import './MainContent.scss';
import { DetailsPane } from '../DetailsPane';
import { ControlsDetailsPane, DetailsPaneController } from '../../ts/DetailsPane';
import { useState } from 'preact/hooks';
import { getMainContentState } from './getMainContentState';

export const DetailsPaneControls = createContext<ControlsDetailsPane>(null!);

export const MainContentArea = (props : AppProps) => {
    if(!props.report) return null;

    const state = getMainContentState(props.report);
    
    const mainContent = getMainContent(props);
    const detailsContent = getDetailsContent(props);
    return (
        <main id="mainContent">
            <DetailsPaneControls.Provider value={new DetailsPaneController()}>
                {mainContent}
                
            </DetailsPaneControls.Provider>
        </main>);
}

const getMainContent = (props : AppProps) => {
    switch(props.viewMode)
    {
    case FeaturesAndScenarios:
    case Assets:
        return (<AssetsLister />);
    case Errors:
        return (<ErrorsLister />);
    case Performables:
        return (<PerformablesLister />);
    default:
        throw new Error(`Unexpected view mode: ${props.viewMode}`);
    }
}
