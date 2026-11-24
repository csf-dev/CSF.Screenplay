import { ScenarioContainerItem, FeatureContainer, ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { IdentifierAndNameModel } from "../../ts/ReportLoader";
import { Scenario } from "../ScenarioItem";
import classes from './Feature.module.scss';
import { useContext } from "preact/hooks";
import { ExpandedItemIds } from "../FeaturesAndScenariosLister";

export const Feature = (props : ScenarioContainerItem) => {
    const featureIdInfo = getFeatureIdAndName(props);
    const featureId = (featureIdInfo.IsGeneratedId || featureIdInfo.Id === featureIdInfo.Name)
        ? null
        : (<span className={classes.identifier} title="Feature identifier">{featureIdInfo.Id}</span>);
    const featureClass = [classes.feature];
    const collapsibleContext = useContext(ExpandedItemIds);
    const isExpanded = collapsibleContext.isExpanded(props);
    if(!isExpanded)
        featureClass.push(classes.collapsed);

    return (
        <li className={featureClass.join(' ')}>
            {featureId}
            <h3 title="Feature name; click to expand/collapse" onClick={() => collapsibleContext.toggleExpanded(props)}>{featureIdInfo.Name}</h3>
            { isExpanded? <ul>{props.scenarios.map(x => (<Scenario {...x} key={x.itemKey} />))}</ul> : null }
        </li>
    );
}

const getFeatureIdAndName : (f : ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : { Id: null, Name: 'No feature', IsGeneratedId: true };
}
