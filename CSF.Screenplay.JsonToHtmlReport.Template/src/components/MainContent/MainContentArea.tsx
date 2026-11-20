import { AssetsLister } from '../AssetsLister';
import { ErrorsLister } from '../ErrorsLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import type { ViewMode } from '../Navigation'
import { FeaturesAndScenarios, Assets, Errors, Performables } from '../Navigation';
import { PerformablesLister } from '../PerformablesLister';

export const MainContentArea = (props : ViewMode) => {
    const mainContent = getMainContent(props);
    return (<main>{mainContent}</main>);
}

const getMainContent = (viewMode : ViewMode) => {
    switch(viewMode)
    {
        case FeaturesAndScenarios:
            return (<FeaturesAndScenariosLister />);
        case Assets:
            return (<AssetsLister />);
        case Errors:
            return (<ErrorsLister />);
        case Performables:
            return (<PerformablesLister />);
        default:
            throw new Error('Unexpected view mode');
    }
}