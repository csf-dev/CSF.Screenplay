import { CollapsibleContext, ControlsCollapsing, FeaturesAndScenarios, FeaturesAndScenariosData, ScenarioContainerItem } from "../../ts/FeaturesAndScenarios";
import { Feature } from "../FeatureItem";
// import { FeaturesAndScenariosFilter } from "../FeaturesAndScenariosFilter";
import './FeaturesAndScenariosLister.scss';
import { createContext } from "preact";

export const ExpandedItemIds = createContext<ControlsCollapsing>(null!);

export const FeaturesAndScenariosLister = (props : FeaturesAndScenariosData) => {
    const allScenarioContainers = getAllScenarioContainers(props.featuresAndScenarios);

    return (
        <section id="featuresAndScenarios">
            <ExpandedItemIds.Provider value={new CollapsibleContext()}>
                <h2>Features &amp; scenarios</h2>
                {/* <FeaturesAndScenariosFilter /> */}
                <ul class="featureList" role="list">{allScenarioContainers.map(x => <Feature {...x} itemKey={x.itemKey} />)}</ul>
            </ExpandedItemIds.Provider>
        </section>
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

