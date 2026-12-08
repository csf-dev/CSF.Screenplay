import { ScenarioContainer } from "../../ts/ScenarioAggregator";
import { failedOutcome } from "../../ts/ReportLoader";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import './Scenario.scss';
import { ScenarioIdentifier } from "./ScenarioIdentifier";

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
            {
                isExpanded
                    ? (
                        <ol class="reportableList" role="list" aria-label="List of reportable items">{props.item.performance.Reportables.map(x =>
                            (
                                <Reportable context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
                            ))}
                        </ol>
                    )
                    : null
            }
        </li>
    );
}
