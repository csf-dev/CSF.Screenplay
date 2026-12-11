import { IdentifierAndNameModel } from "../../ts/ReportModels";

export const ScenarioIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Scenario identifier" role="note" aria-label="Unique identifier">{props.getHyphenatedId()}</span>;
};
