import {
    FeaturesAndScenarios,
    FeaturesAndScenariosData,
    ScenarioContainerItem
} from "../../ts/FeaturesAndScenarios";
import { DetailsPane } from "../DetailsPane";
import { Feature } from "../FeatureItem";
import { MainContentProps } from "../MainContent";
import './FeaturesAndScenariosLister.scss';
import { getFeaturesAndScenariosContext } from "./getFeaturesAndScenariosContext";

export const FeaturesAndScenariosLister = (props : MainContentProps<FeaturesAndScenariosData>) => {
    const allScenarioContainers = getAllScenarioContainers(props.value.featuresAndScenarios);
    const detailsContent = getDetailsContent(props);
    const context = getFeaturesAndScenariosContext();

    return (
        <>
            <section id="featuresAndScenarios">
                    <h2>Features &amp; scenarios</h2>
                    <ul class="featureList" role="list">
                        {allScenarioContainers.map(x => (
                            <Feature item={x} context={context} featuresAndScenarios={props.value} shared={props.shared} key={x.itemKey} />
                        ))}
                    </ul>
            </section>
            <DetailsPane {...props}>{detailsContent}</DetailsPane>
        </>
    );
}

const getAllScenarioContainers = (featuresAndScenarios : FeaturesAndScenarios) : ScenarioContainerItem[] => {
    const scenarioContainers : ScenarioContainerItem[] = [];

    for(const featureKey in featuresAndScenarios.features) {
        scenarioContainers.push(featuresAndScenarios.features[featureKey]);
    }
    if(featuresAndScenarios.noFeatureScenarios.scenarios.length) {
        scenarioContainers.push(featuresAndScenarios.noFeatureScenarios);
    }

    return scenarioContainers;
}

const getDetailsContent = (props : MainContentProps<FeaturesAndScenariosData>) => {
    return `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas elementum nibh justo. Vestibulum dapibus, ex a gravida pretium, ante dui condimentum mauris, sit amet pellentesque sapien ipsum at nunc. Suspendisse semper sem eget turpis iaculis iaculis. Mauris id ornare orci. In dictum ornare nibh, nec gravida velit tincidunt eget. Proin condimentum vehicula nunc quis faucibus. In pharetra tellus vel pulvinar dapibus. Quisque porttitor quam in tempus convallis. Aliquam hendrerit arcu sit amet diam congue, id semper velit rhoncus. Proin ligula purus, pulvinar eu varius eu, sollicitudin in magna. Donec condimentum vulputate enim, vel pulvinar dui molestie sed. Ut non ex dui. Aenean ullamcorper sodales purus, a placerat erat cursus non. Nullam nec metus pellentesque, hendrerit enim eu, pellentesque ex. In vitae ultrices purus. Quisque iaculis tempor felis vel volutpat.

Cras eu dolor tellus. Fusce ornare id diam in pharetra. Sed dolor libero, convallis porta varius nec, malesuada a purus. Nunc eget elit et risus lobortis lacinia. Nam ut malesuada sem. Mauris eu rhoncus enim. Nullam vehicula molestie est sit amet tincidunt. Etiam pulvinar lorem magna, nec accumsan magna aliquet eget. Maecenas dictum cursus nunc nec scelerisque. Vivamus id nisl mi.

Fusce sodales elit risus, at rhoncus dui imperdiet sed. Duis aliquet sapien et dolor ornare sagittis nec id nisi. Donec ornare a dui iaculis laoreet. Fusce fringilla lorem est, sit amet tincidunt eros tristique at. Mauris ac lorem ac augue malesuada tempor. Fusce semper blandit vestibulum. Vestibulum semper finibus ex, ac dapibus urna ornare vel. Duis a risus gravida, tempus augue a, egestas dolor. Donec varius et metus ut faucibus. Nunc varius velit eget massa pharetra interdum. Interdum et malesuada fames ac ante ipsum primis in faucibus.`;
}