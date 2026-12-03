import { FeaturesAndScenariosData } from "../../ts/FeaturesAndScenarios";
import { MainContentState } from "../MainContent";

export type FeaturesAndScenariosProps<T extends {}> = {
    item : T,
    shared : MainContentState,
    featuresAndScenarios : FeaturesAndScenariosData,
    context : FeaturesAndScenariosContext,
}

export type FeaturesAndScenariosContext = {
    selectedReportableKey : string | null,
    setSelectedReportableKey(key : string) : void,
    expandedKeys : Set<string>,
    expandByKey(key : string) : void,
    collapseByKey(key : string) : void,
    toggleExpandedByKey(key : string) : void,
}