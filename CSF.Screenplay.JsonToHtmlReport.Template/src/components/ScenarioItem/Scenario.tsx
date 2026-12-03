import { ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { failedOutcome } from "../../ts/ReportLoader";
import { FeaturesAndScenariosProps, shouldShowId } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import './Scenario.scss';
import { hyphenateDotNetName } from "../../ts/Utils";
import { ScenarioIdentifier } from "./ScenarioIdentifier";

export const Scenario = (props : FeaturesAndScenariosProps<ScenarioContainer> ) => {
    const scenarioClass = ['scenario'];
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    if(!isExpanded)
        scenarioClass.push('collapsed');
    if(props.item.performance.Outcome == failedOutcome) scenarioClass.push('Failed');

    return (
        <li className={scenarioClass.join(' ')}>
            {shouldShowId(props.item.scenario) ? <ScenarioIdentifier {...props.item.scenario} /> : null}
            <h4 title="Scenario name; click to expand/collapse" onClick={() => props.context.toggleExpandedByKey(props.item.itemKey)}>{hyphenateDotNetName(props.item.scenario.Name)}</h4>
            {isExpanded ? <ol role="list">{props.item.performance.Reportables.map(x => (<Reportable {...x} key={x.itemKey} />))}</ol> : null}
        </li>
    );
}
