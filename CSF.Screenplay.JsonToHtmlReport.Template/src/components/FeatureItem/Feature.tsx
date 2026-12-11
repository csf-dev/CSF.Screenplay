import { ScenarioContainerItem } from "../../ts/ScenarioAggregator";
import { Scenario } from "../ScenarioItem";
import './Feature.scss';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { FeatureIdentifier } from "./FeatureIdentifier";
import { getIdAndName } from "./getIdAndName";
import { toKeyPressHandler } from "../../ts";

export const Feature = (props : FeaturesAndScenariosProps<ScenarioContainerItem>) => {
    const featureIdInfo = getIdAndName(props.item);
    const featureClass = ['feature'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        featureClass.push('collapsed');
    const selectHandler = () => props.context.toggleExpandedByKey(props.item.itemKey);

    return (
        <li class={featureClass.join(' ')}>
            {featureIdInfo.hasDistinctId ? FeatureIdentifier(featureIdInfo) : null}
            <h3><div title="Feature name; click to expand/collapse"
                     onClick={selectHandler}
                     onKeyPress={toKeyPressHandler(selectHandler)}
                     tabIndex={0}
                     role="button"
                     aria-label="The human-readable feature name">{featureIdInfo.getHyphenatedName()}</div></h3>
            {isExpanded
                ? (
                    <ul role="list" aria-label="List of scenarios">
                        {props.item.scenarios.map(x => (
                            <Scenario context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
                        ))}
                    </ul>
                )
                : null }
        </li>
    );
}


