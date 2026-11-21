import { FeaturesAndScenarios, FeaturesAndScenariosData, ScenarioContainerItem } from "../../ts/FeaturesAndScenarios";
import { Feature } from "../FeatureItem";
import { FeaturesAndScenariosFilter } from "../FeaturesAndScenariosFilter";
import classes from './FeaturesAndScenariosLister.module.scss';

export const FeaturesAndScenariosLister = (props : FeaturesAndScenariosData) => {
    const allScenarioContainers = getAllScenarioContainers(props.featuresAndScenarios);
    return (
        <section>
            <h2>Features &amp; scenarios</h2>
            <FeaturesAndScenariosFilter />
            <ul className={classes.featureList}>{allScenarioContainers.map(x => Feature(x))}</ul>
        </section>
    );
}

const getAllScenarioContainers = (featuresAndScenarios : FeaturesAndScenarios) : ScenarioContainerItem[] => {
    const scenarioContainers : ScenarioContainerItem[] = [];
    for(const featureKey in featuresAndScenarios.features) {
        scenarioContainers.push(featuresAndScenarios.features[featureKey]);
    }
    if(featuresAndScenarios.noFeatureScenarios.scenarios.length) {
        scenarioContainers.push(featuresAndScenarios.noFeatureScenarios);
    }
    return scenarioContainers;
}