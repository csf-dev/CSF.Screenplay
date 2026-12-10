import { ScenarioContainer } from "../../ts/ScenarioAggregator";
import { failedOutcome } from "../../ts/ReportLoader";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import './Scenario.scss';
import { ScenarioIdentifier } from "./ScenarioIdentifier";
import { ReportablesList } from "../ReportablesList";

export const Scenario = (props : FeaturesAndScenariosProps<ScenarioContainer>) => {
    const scenarioClass = ['scenario'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        scenarioClass.push('collapsed');
    if(props.item.performance.Outcome == failedOutcome) scenarioClass.push('failed');

    return (
        <li className={scenarioClass.join(' ')}>
            {props.item.scenario.hasDistinctId ? ScenarioIdentifier(props.item.scenario) : null}
            <h4 title="Scenario name; click to expand/collapse"
                onClick={() => props.context.toggleExpandedByKey(props.item.itemKey)}>{props.item.scenario.getHyphenatedName()}</h4>
            {isExpanded ? <ReportablesList context={props.context} featuresAndScenarios={props.featuresAndScenarios} item={props.item.performance} shared={props.shared} /> : null}
        </li>
    );
}
