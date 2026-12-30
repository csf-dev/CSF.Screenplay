import { ScenarioContainer, ScenarioContainerItem } from "../../ts/ScenarioAggregator";
import { Scenario } from "../ScenarioItem";
import './Feature.scss';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { FeatureIdentifier } from "./FeatureIdentifier";
import { getIdAndName } from "./getIdAndName";
import { failedOutcome } from "../../ts/ReportLoader";
import { useRef } from "preact/hooks";
import { useAutoFocus } from "../../effects";

/**
 * Component renders a single Screenplay Feature
 * 
 * This is also used to display a collection of scenarios which do not have a feature (if such
 * a thing exists in the report).
 * Each feature contains a collection of {@link Scenario} components.
 * 
 * _Note that the setting of `role="list"` on the `<ul>` list of scenarios is intentional._
 * Safari (WebKit) drops the `role="list"` semantics when a `<ul>` or `<ol>` is styled using
 * `list-style-type: none`, as it is here.  Explicitly adding the role back, restores that
 * behaviour in Safari and is harmless to other browsers.
 * 
 * @param props The props for a scenario-container
 */
export const Feature = (props : FeaturesAndScenariosProps<ScenarioContainerItem>) => {
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    const featureClass = getClasses(isExpanded, props.item.scenarios);
    const featureIdInfo = getIdAndName(props.item);
    const selectHandler = () => {
        props.context.toggleExpandedByKey(props.item.itemKey);
        props.context.setSelectedItemKey(props.item.itemKey);
    }
    const headingId = `feature_${featureIdInfo.Id}`;
    const isSelected = props.item.itemKey === props.context.selectedItemKey;
    const showsDetail = props.item.itemKey === props.context.detailItemKey;
    const elementRef = useRef<HTMLLIElement>(null);
    useAutoFocus(elementRef, isSelected);

    return (
        <li role="treeitem"
            class={featureClass.join(' ')}
            aria-labelledby={headingId}
            aria-expanded={isExpanded}
            aria-selected={showsDetail}
            tabindex={isSelected ? 0 : -1}
            ref={elementRef}>
            {featureIdInfo.hasDistinctId ? FeatureIdentifier(featureIdInfo) : null}
            <h3 id={headingId}>
                <div title="Feature name; click to expand/collapse"
                     onClick={selectHandler}
                     role="button"
                     aria-label={featureIdInfo.Name}>{featureIdInfo.getHyphenatedName()}</div>
            </h3>
            {isExpanded
                ? (
                    <ul role="group" aria-label="List of scenarios">
                        {props.item.scenarios.map(x => (
                            <Scenario context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
                        ))}
                    </ul>
                )
                : null }
        </li>
    );
}

const getClasses = (isExpanded : boolean, scenarios : ScenarioContainer[]) => {
    const featureClass = ['feature'];
    if(!isExpanded)
        featureClass.push('collapsed');
    if(scenarios.some(s => s.performance.Outcome == failedOutcome))
        featureClass.push('failures');
    return featureClass;
}


