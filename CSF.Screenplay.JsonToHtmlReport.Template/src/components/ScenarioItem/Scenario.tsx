import { ScenarioContainer } from "../../ts/ScenarioAggregator";
import { failedOutcome } from "../../ts/ReportLoader";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import './Scenario.scss';
import { ScenarioIdentifier } from "./ScenarioIdentifier";
import { ReportablesList } from "../ReportablesList";
import { useRef } from "preact/hooks";
import { useAutoFocus } from "../../effects";

export const Scenario = (props : FeaturesAndScenariosProps<ScenarioContainer>) => {
    const scenarioClass = ['scenario'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        scenarioClass.push('collapsed');
    if(props.item.performance.Outcome == failedOutcome) scenarioClass.push('failed');
    const selectHandler = () => {
        props.context.toggleExpandedByKey(props.item.itemKey);
        props.context.setSelectedItemKey(props.item.itemKey);
    }
    const headingId = `scenario_${props.item.scenario.Id}`;
    const isSelected = props.item.itemKey === props.context.selectedItemKey;
    const showsDetail = props.item.itemKey === props.context.detailItemKey;
    const elementRef = useRef<HTMLLIElement>(null);
    useAutoFocus(elementRef, isSelected);

    return (
        <li role="treeitem"
            class={scenarioClass.join(' ')}
            aria-labelledby={headingId}
            aria-expanded={isExpanded}
            aria-selected={showsDetail}
            tabindex={isSelected ? 0 : -1}
            ref={elementRef}>
            {props.item.scenario.hasDistinctId ? ScenarioIdentifier(props.item.scenario) : null}
            <h4 id={headingId}>
                <div title="Scenario name; click to expand/collapse"
                     onClick={selectHandler}
                     role="button"
                     aria-label={props.item.scenario.Name}>{props.item.scenario.getHyphenatedName()}</div>
            </h4>
            {isExpanded ? <ReportablesList context={props.context} featuresAndScenarios={props.featuresAndScenarios} item={props.item.performance} shared={props.shared} /> : null}
        </li>
    );
}
