import { AssetsLister } from '../AssetsLister';
import { ErrorsLister } from '../ErrorsLister';
import { FeaturesAndScenariosLister } from '../FeaturesAndScenariosLister';
import { FeaturesAndScenarios, Assets, Errors, Performables } from '../Navigation';
import { PerformablesLister } from '../PerformablesLister';
import { AppProps } from '../App';
import { getFeaturesAndScenariosProvider } from '../../ts/FeaturesAndScenarios';
import './MainContent.scss';
import { DetailsPane } from '../DetailsPane';
import { DetailsPaneController } from '../../ts/DetailsPane';
import { createContext } from "preact";

export const DetailsPaneControls = createContext<DetailsPaneController>(null!);

export const MainContentArea = (props : AppProps) => {
    if(!props.report) return null;
    const mainContent = getMainContent(props);
    const detailsContent = getDetailsContent(props);
    return (
        <main id="mainContent">
            <DetailsPaneControls.Provider value={new DetailsPaneController()}>
                {mainContent}
                <DetailsPane>{detailsContent}</DetailsPane>
            </DetailsPaneControls.Provider>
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

const getDetailsContent = (props : AppProps) => {
    return `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas elementum nibh justo. Vestibulum dapibus, ex a gravida pretium, ante dui condimentum mauris, sit amet pellentesque sapien ipsum at nunc. Suspendisse semper sem eget turpis iaculis iaculis. Mauris id ornare orci. In dictum ornare nibh, nec gravida velit tincidunt eget. Proin condimentum vehicula nunc quis faucibus. In pharetra tellus vel pulvinar dapibus. Quisque porttitor quam in tempus convallis. Aliquam hendrerit arcu sit amet diam congue, id semper velit rhoncus. Proin ligula purus, pulvinar eu varius eu, sollicitudin in magna. Donec condimentum vulputate enim, vel pulvinar dui molestie sed. Ut non ex dui. Aenean ullamcorper sodales purus, a placerat erat cursus non. Nullam nec metus pellentesque, hendrerit enim eu, pellentesque ex. In vitae ultrices purus. Quisque iaculis tempor felis vel volutpat.

Cras eu dolor tellus. Fusce ornare id diam in pharetra. Sed dolor libero, convallis porta varius nec, malesuada a purus. Nunc eget elit et risus lobortis lacinia. Nam ut malesuada sem. Mauris eu rhoncus enim. Nullam vehicula molestie est sit amet tincidunt. Etiam pulvinar lorem magna, nec accumsan magna aliquet eget. Maecenas dictum cursus nunc nec scelerisque. Vivamus id nisl mi.

Fusce sodales elit risus, at rhoncus dui imperdiet sed. Duis aliquet sapien et dolor ornare sagittis nec id nisi. Donec ornare a dui iaculis laoreet. Fusce fringilla lorem est, sit amet tincidunt eros tristique at. Mauris ac lorem ac augue malesuada tempor. Fusce semper blandit vestibulum. Vestibulum semper finibus ex, ac dapibus urna ornare vel. Duis a risus gravida, tempus augue a, egestas dolor. Donec varius et metus ut faucibus. Nunc varius velit eget massa pharetra interdum. Interdum et malesuada fames ac ante ipsum primis in faucibus.`;
}