import { IdentifierAndNameModel } from "../../ts/ReportModels";

export const ScenarioIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Scenario identifier">{props.getHyphenatedId()}</span>;
};
