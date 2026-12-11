import { IdentifierAndNameModel } from "../../ts/ReportModels";

export const FeatureIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Feature identifier" role="note" aria-label="Unique identifier">{props.getHyphenatedId()}</span>;
};
