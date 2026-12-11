import { FeaturesAndScenariosData } from "../../ts/ScenarioAggregator";
import { SharedContentState } from "../MainContent";
import { FeaturesAndScenariosContext } from "./FeaturesAndScenariosContext";

export type FeaturesAndScenariosProps<T extends {}> = {
    item : T,
    shared : SharedContentState,
    featuresAndScenarios : FeaturesAndScenariosData,
    context : FeaturesAndScenariosContext,
}

