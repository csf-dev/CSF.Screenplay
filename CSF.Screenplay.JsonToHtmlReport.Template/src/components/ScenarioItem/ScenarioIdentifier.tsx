import { IdentifierAndNameModel } from "../../ts/ReportLoader";

export const ScenarioIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Scenario identifier">{props.Id}</span>;
};
