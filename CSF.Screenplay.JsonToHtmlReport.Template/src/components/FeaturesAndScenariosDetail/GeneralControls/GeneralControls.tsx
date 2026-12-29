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
            <h4>Show</h4>
            <div class="field">
                <label htmlFor="filterScenarios">Scenarios</label>
                <select id="filterScenarios" onChange={(ev) => props.setScenarioFilter((ev.target! as HTMLSelectElement).value as ScenarioFilterSetting)}>
                    <option value={allScenarios} selected={props.scenarioFilter == allScenarios}>All scenarios</option>
                    <option value={onlySuccessfulScenarios} selected={props.scenarioFilter == onlySuccessfulScenarios}>Only succesful scenarios</option>
                    <option value={onlyFailingScenarios} selected={props.scenarioFilter == onlyFailingScenarios}>Only failing scenarios</option>
                </select>
            </div>
            <div class="field">
                <label htmlFor="hiddenPerformables">Hidden performables</label>
                <input type="checkbox" id="hiddenPerformables" checked={props.showHiddenPerformables} onClick={() => props.setShowHiddenPerformables(!props.showHiddenPerformables)} />
            </div>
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