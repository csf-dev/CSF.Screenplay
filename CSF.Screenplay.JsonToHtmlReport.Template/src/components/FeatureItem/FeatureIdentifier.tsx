import { IdentifierAndNameModel } from "../../ts/ReportLoader";

export const FeatureIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Feature identifier">{props.Id}</span>;
};
