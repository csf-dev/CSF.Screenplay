import {
    FeaturesAndScenarios,
    FeaturesAndScenariosData,
    ScenarioContainerItem
} from "../../ts/FeaturesAndScenarios";
import { DetailsPane } from "../DetailsPane";
import { Feature } from "../FeatureItem";
import { FeaturesAndScenariosDetail } from "../FeaturesAndScenariosDetail";
import { MainContentProps } from "../MainContent";
import './FeaturesAndScenariosLister.scss';
import { getFeaturesAndScenariosContext } from "./getFeaturesAndScenariosContext";

export const FeaturesAndScenariosLister = (props : MainContentProps<FeaturesAndScenariosData>) => {
    const allScenarioContainers = getAllScenarioContainers(props.value.featuresAndScenarios);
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
            <DetailsPane {...props}>
                <FeaturesAndScenariosDetail {...props} context={context} />
            </DetailsPane>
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
