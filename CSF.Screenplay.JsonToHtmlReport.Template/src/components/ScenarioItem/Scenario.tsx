import { useContext } from "preact/hooks";
import { ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { failedOutcome } from "../../ts/ReportLoader";
import { ExpandedItemIds } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import './Scenario.scss';
import { hyphenateDotNetName } from "../../ts/Utils";

export const Scenario = (props : ScenarioContainer) => {
    const scenarioId = (props.scenario.IsGeneratedId || props.scenario.Id === props.scenario.Name)
        ? null
        : (<span class="identifier" title="Scenario identifier">{props.scenario.Id}</span>);
    const scenarioClass = ['scenario'];
    const collapsibleContext = useContext(ExpandedItemIds);
    const isExpanded = collapsibleContext.isExpanded(props);
    if(!isExpanded)
        scenarioClass.push('collapsed');
    if(props.performance.Outcome == failedOutcome) scenarioClass.push('Failed');

    return (
        <li className={scenarioClass.join(' ')}>
            {scenarioId}
            <h4 title="Scenario name; click to expand/collapse" onClick={() => collapsibleContext.toggleExpanded(props)}>{hyphenateDotNetName(props.scenario.Name)}</h4>
            { isExpanded ? <ol role="list">{props.performance.Reportables.map(x => (<Reportable {...x} key={x.itemKey} />))}</ol> : null }
        </li>
    );
}
