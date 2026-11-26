import { AssetsLister } from '../AssetsLister';
import { ErrorsLister } from '../ErrorsLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import { FeaturesAndScenarios, Assets, Errors, Performables } from '../Navigation';
import { PerformablesLister } from '../PerformablesLister';
import { AppProps } from '../App';
import { getFeaturesAndScenariosProvider } from '../../ts/FeaturesAndScenarios';
import './MainContent.scss';
import { DetailsPane } from '../DetailsPane';

export const MainContentArea = (props : AppProps) => {
    if(!props.report) return null;
    const mainContent = getMainContent(props);
    return (
        <main id="mainContent">
            {mainContent}
            <DetailsPane />
        </main>);
}

const getMainContent = (props : AppProps) => {
    switch(props.viewMode)
    {
    case FeaturesAndScenarios:
        const featuresAndScenarios = getFeaturesAndScenariosProvider().getFeaturesAndScenarios(props.report!);
        return (<FeaturesAndScenariosLister {...featuresAndScenarios} />);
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