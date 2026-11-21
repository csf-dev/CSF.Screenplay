import { ScenarioContainerItem, FeatureContainer } from "../../ts/FeaturesAndScenarios";
import { IdentifierAndNameModel } from "../../ts/ReportLoader";
import { Scenario } from "../ScenarioItem";
import classes from './Feature.module.scss';

export const Feature = (props : ScenarioContainerItem) => {
    const featureIdInfo = getFeatureIdAndName(props);
    const featureId = (featureIdInfo.IsGeneratedId || featureIdInfo.Id === featureIdInfo.Name)
        ? null
        : (<span class="identifier" title="Feature identifier">{featureIdInfo.Id}</span>);

    return (
        <li className={classes.feature}>
            {featureId}
            <h3 class="name" title="Feature name; click to expand/collapse">{featureIdInfo.Name}</h3>
            <ul class="collapsible">{props.scenarios.map(x => Scenario(x))}</ul>
        </li>
    );
}

const getFeatureIdAndName : (f : ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : { Id: null, Name: 'No feature', IsGeneratedId: true };
}
