import { ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { Reportable } from "../ReportableItem";

export const Scenario = (props : ScenarioContainer) => {
    const scenarioId = (props.scenario.IsGeneratedId || props.scenario.Id === props.scenario.Name)
        ? null
        : (<span class="identifier" title="Scenario identifier">{props.scenario.Id}</span>);
    return (
        <li>
            {scenarioId}
            <h4 class="name" title="Scenario name; click to expand/collapse">{props.scenario.Name}</h4>
            <ol class="collapsible">{props.performance.Reportables.map(x => Reportable(x))}</ol>
        </li>
    );
}
