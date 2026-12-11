import { ScenarioContainerItem, FeatureContainer } from "../../ts/ScenarioAggregator";
import { IdentifierAndNameModel } from "../../ts/ReportModels";

export const getIdAndName: (f: ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : new IdentifierAndNameModel({ Id: null, Name: 'No feature', IsGeneratedId: true });
};
