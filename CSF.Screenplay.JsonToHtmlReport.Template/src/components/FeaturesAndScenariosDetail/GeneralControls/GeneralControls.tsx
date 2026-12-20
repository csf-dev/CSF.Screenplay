import { DetailsSection } from "../../DetailsPane"
import { allScenarios, onlyFailingScenarios, onlySuccessfulScenarios, ScenarioFilterSetting } from "../../FeaturesAndScenariosLister";

export const GeneralControls = (props : GeneralControlsProps) => {
    return (
        <DetailsSection Heading="Features and Scenarios" Id="featuresAndScenariosDetails" InitiallyExpanded={false}>
            <h4>Expand/collapse</h4>
            <button onClick={() => props.collapseAll()}>Collapse all</button>
            <button onClick={() => props.expandAll(1)}>Expand all features</button>
            <button onClick={() => props.expandAll(2)}>Expand all scenarios</button>
            <button onClick={() => props.expandAll(3)}>Expand all scenarios and top-level reportables</button>
            <h4>Filter</h4>
            <p>Show scenarios:</p>
            <label htmlFor="allScenarios">All scenarios</label>
            <input name="scenarioFilter" type="radio" id="allScenarios" onClick={() => props.setScenarioFilter(allScenarios)} checked={props.scenarioFilter == allScenarios} />
            <label htmlFor="passingScenarios">Only succesful scenarios</label>
            <input name="scenarioFilter" type="radio" id="passingScenarios" onClick={() => props.setScenarioFilter(onlySuccessfulScenarios)} checked={props.scenarioFilter == onlySuccessfulScenarios} />
            <label htmlFor="failingScenarios">Only failing scenarios</label>
            <input name="scenarioFilter" type="radio" id="failingScenarios" onClick={() => props.setScenarioFilter(onlyFailingScenarios)} checked={props.scenarioFilter == onlyFailingScenarios} />
            <p>Show performables:</p>
            <label htmlFor="hiddenPerformables">Show hidden performables</label>
            <input type="checkbox" checked={props.showHiddenPerformables} onClick={() => props.setShowHiddenPerformables(!props.showHiddenPerformables)} />
        </DetailsSection>
    );
}

export type GeneralControlsProps = {
    collapseAll : () => void,
    expandAll : (level : number) => void,
    scenarioFilter : ScenarioFilterSetting,
    setScenarioFilter : (setting : ScenarioFilterSetting) => void,
    showHiddenPerformables: boolean,
    setShowHiddenPerformables: (m : boolean) => void,
}