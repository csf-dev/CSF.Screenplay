import { useContext } from "preact/hooks";
import { ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { failedOutcome, ReportableModel } from "../../ts/ReportLoader";
import { ExpandedItemIds } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import classes from './Scenario.module.scss';

export const Scenario = (props : ScenarioContainer) => {
    const scenarioId = (props.scenario.IsGeneratedId || props.scenario.Id === props.scenario.Name)
        ? null
        : (<span className={classes.identifier} title="Scenario identifier">{props.scenario.Id}</span>);
    const scenarioClass = [classes.scenario];
    const collapsibleContext = useContext(ExpandedItemIds);
    const isExpanded = collapsibleContext.isExpanded(props);
    if(!isExpanded)
        scenarioClass.push(classes.collapsed);
    if(props.performance.Outcome == failedOutcome) scenarioClass.push(classes.Failed);

    return (
        <li className={scenarioClass.join(' ')}>
            {scenarioId}
            <h4 title="Scenario name; click to expand/collapse" onClick={() => collapsibleContext.toggleExpanded(props)}>{props.scenario.Name}</h4>
            { isExpanded ? <ol>{props.performance.Reportables.map(x => (<Reportable {...x} key={x.itemKey} />))}</ol> : null }
        </li>
    );
}
