import { FeaturesAndScenariosData, ScenarioContainerItem } from "../../ts/ScenarioAggregator";
import { DetailsPane } from "../DetailsPane";
import { Feature } from "../FeatureItem";
import { FeaturesAndScenariosDetail } from "../FeaturesAndScenariosDetail";
import { FeaturesAndScenariosProps } from "./FeaturesAndScenariosProps";
import { getFilteredFeatures } from "./getFilteredFeatures";
import { handleKeyPress } from "./handleKeyPress";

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
export const FeaturesAndScenariosLister = (props : FeaturesAndScenariosProps<FeaturesAndScenariosListerProps>) => {
    const filteredFeatures = getFilteredFeatures(props.context.scenarioFilter, props.item.allScenarioContainers);
    return (
        <>
            <section id="featuresAndScenarios">
                <h2>Features &amp; scenarios</h2>
                <ul class="featureList" role="tree"
                    aria-label="Tree view; shows features, scenarios and their performance reports"
                    onKeyDown={ev => handleKeyPress(ev, props.item.allScenarioContainers, props.context)}>
                    {filteredFeatures.map(x => (
                        <Feature item={x} context={props.context} featuresAndScenarios={props.item} shared={props.shared} key={x.itemKey} />
                    ))}
                </ul>
            </section>
            <DetailsPane shared={props.shared} value={props.item}>
                <FeaturesAndScenariosDetail shared={props.shared} value={props.item} context={props.context} />
            </DetailsPane>
        </>
    );
}

export type FeaturesAndScenariosListerProps = FeaturesAndScenariosData & {
    allScenarioContainers: ScenarioContainerItem[]
}


