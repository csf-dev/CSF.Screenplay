import {
    FeaturesAndScenarios,
    FeaturesAndScenariosData,
    ScenarioContainerItem
} from "../../ts/ScenarioAggregator";
import { ContentProps } from "../MainContent";
import { FeaturesAndScenariosLister } from "./FeaturesAndScenariosLister";
import { getFeaturesAndScenariosContext } from "./getFeaturesAndScenariosContext";

/**
 * Smart 'container' component renders {@link FeaturesAndScenariosLister} using connected data.
 * 
 * @param props The props for the feature list
 */
export const FeaturesAndScenariosListerContainer = (props : ContentProps<FeaturesAndScenariosData>) => {
    const allScenarioContainers = getAllScenarioContainers(props.value.featuresAndScenarios);
    const context = getFeaturesAndScenariosContext(allScenarioContainers);

    return <FeaturesAndScenariosLister context={context} featuresAndScenarios={props.value} item={({...props.value, allScenarioContainers})} shared={props.shared} />;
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