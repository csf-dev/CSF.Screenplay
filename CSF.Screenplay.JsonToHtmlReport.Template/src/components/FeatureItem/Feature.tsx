import { ScenarioContainerItem, ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { Scenario } from "../ScenarioItem";
import './Feature.scss';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { hyphenateDotNetName } from "../../ts/Utils";
import { FeatureIdentifier } from "./FeatureIdentifier";
import { shouldShowId } from "../FeaturesAndScenariosLister";
import { getIdAndName } from "./getIdAndName";

export const Feature = (props : FeaturesAndScenariosProps<ScenarioContainerItem>) => {
    const featureIdInfo = getIdAndName(props.item);
    const featureClass = ['feature'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        featureClass.push('collapsed');

    return (
        <li class={featureClass.join(' ')}>
            {shouldShowId(featureIdInfo) ? <FeatureIdentifier {...featureIdInfo} /> : null}
            <h3 title="Feature name; click to expand/collapse" onClick={() => props.context.toggleExpandedByKey(props.item.itemKey)}>{hyphenateDotNetName(featureIdInfo.Name)}</h3>
            {isExpanded
                ? (
                    <ul role="list">
                        {props.item.scenarios.map(x => (
                            <Scenario context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
                        ))}
                    </ul>
                )
                : null }
        </li>
    );
}


