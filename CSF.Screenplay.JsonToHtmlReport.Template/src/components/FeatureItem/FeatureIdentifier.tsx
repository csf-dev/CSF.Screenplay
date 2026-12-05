import { IdentifierAndNameModel } from "../../ts/AugmentedScreenplayReport";

export const FeatureIdentifier = (props: IdentifierAndNameModel) => {
    return <span class="identifier" title="Feature identifier">{props.getHyphenatedId}</span>;
};
