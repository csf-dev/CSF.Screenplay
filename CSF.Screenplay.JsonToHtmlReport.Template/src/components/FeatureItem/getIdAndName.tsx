import { ScenarioContainerItem, FeatureContainer } from "../../ts/FeaturesAndScenarios";
import { IdentifierAndNameModel } from "../../ts/AugmentedScreenplayReport";

export const getIdAndName: (f: ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : new IdentifierAndNameModel({ Id: null, Name: 'No feature', IsGeneratedId: true });
};
