import { ScenarioContainerItem, FeatureContainer, ScenarioContainer } from "../../ts/FeaturesAndScenarios";
import { IdentifierAndNameModel } from "../../ts/ReportLoader";
import { Scenario } from "../ScenarioItem";
import './Feature.scss';
import { useContext } from "preact/hooks";
import { ExpandedItemIds } from "../FeaturesAndScenariosLister";
import { hyphenateDotNetName } from "../../ts/Utils";

export const Feature = (props : ScenarioContainerItem) => {
    const featureIdInfo = getFeatureIdAndName(props);
    const featureId = (featureIdInfo.IsGeneratedId || featureIdInfo.Id === featureIdInfo.Name)
        ? null
        : (<span class="identifier" title="Feature identifier">{featureIdInfo.Id}</span>);
    const featureClass = ['feature'];
    const collapsibleContext = useContext(ExpandedItemIds);
    const isExpanded = collapsibleContext.isExpanded(props);
    if(!isExpanded)
        featureClass.push('collapsed');

    return (
        <li class={featureClass.join(' ')}>
            {featureId}
            <h3 title="Feature name; click to expand/collapse" onClick={() => collapsibleContext.toggleExpanded(props)}>{hyphenateDotNetName(featureIdInfo.Name)}</h3>
            { isExpanded? <ul role="list">{props.scenarios.map(x => (<Scenario {...x} key={x.itemKey} />))}</ul> : null }
        </li>
    );
}

const getFeatureIdAndName : (f : ScenarioContainerItem) => IdentifierAndNameModel = (feature) => {
    return Object.hasOwn(feature, 'feature')
        ? (feature as FeatureContainer).feature
        : { Id: null, Name: 'No feature', IsGeneratedId: true };
}
