import {
    FeaturesAndScenarios,
    FeaturesAndScenariosData,
    ScenarioContainerItem
} from "../../ts/ScenarioAggregator";
import { DetailsPane } from "../DetailsPane";
import { Feature } from "../FeatureItem";
import { FeaturesAndScenariosDetail } from "../FeaturesAndScenariosDetail";
import { ContentProps } from "../MainContent";
import { getFeaturesAndScenariosContext } from "./getFeaturesAndScenariosContext";

/**
 * Component renders a navigable/selectable tree view of Features, Scenarios and the contents of the Screenplay Performances within those scenarios.
 * 
 * _Note that the setting of `role="list"` on the `<ul>` list of features is intentional._
 * Safari (WebKit) drops the `role="list"` semantics when a `<ul>` or `<ol>` is styled using
 * `list-style-type: none`, as it is here.  Explicitly adding the role back, restores that
 * behaviour in Safari and is harmless to other browsers.
 * 
 * @param props The props for the feature list
 */
export const FeaturesAndScenariosLister = (props : ContentProps<FeaturesAndScenariosData>) => {
    const allScenarioContainers = getAllScenarioContainers(props.value.featuresAndScenarios);
    const context = getFeaturesAndScenariosContext();

    return (
        <>
            <section id="featuresAndScenarios">
                    <h2>Features &amp; scenarios</h2>
                    <ul class="featureList" role="list" aria-label="List of features">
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
