import { ScenarioContainer } from "../../ts/ScenarioAggregator";
import { failedOutcome } from "../../ts/ReportLoader";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import './Scenario.scss';
import { ScenarioIdentifier } from "./ScenarioIdentifier";
import { ReportablesList } from "../ReportablesList";
import { toKeyPressHandler } from "../../ts";

export const Scenario = (props : FeaturesAndScenariosProps<ScenarioContainer>) => {
    const scenarioClass = ['scenario'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        scenarioClass.push('collapsed');
    if(props.item.performance.Outcome == failedOutcome) scenarioClass.push('failed');
    const selectHandler = () => props.context.toggleExpandedByKey(props.item.itemKey);

    return (
        <li className={scenarioClass.join(' ')}>
            {props.item.scenario.hasDistinctId ? ScenarioIdentifier(props.item.scenario) : null}
            <h4><div title="Scenario name; click to expand/collapse"
                     onClick={selectHandler}
                     onKeyPress={toKeyPressHandler(selectHandler)}
                     role="button"
                     tabIndex={0}
                     aria-label="The human-readable scenario name">{props.item.scenario.getHyphenatedName()}</div></h4>
            {isExpanded ? <ReportablesList context={props.context} featuresAndScenarios={props.featuresAndScenarios} item={props.item.performance} shared={props.shared} /> : null}
        </li>
    );
}
