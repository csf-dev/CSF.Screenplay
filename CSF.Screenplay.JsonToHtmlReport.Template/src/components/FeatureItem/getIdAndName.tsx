import { ScenarioContainerItem, FeatureContainer } from "../../ts/FeaturesAndScenarios";
import { IdentifierAndNameModel } from "../../ts/ReportLoader";

export const getIdAndName: (f: ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : { Id: null, Name: 'No feature', IsGeneratedId: true };
};
