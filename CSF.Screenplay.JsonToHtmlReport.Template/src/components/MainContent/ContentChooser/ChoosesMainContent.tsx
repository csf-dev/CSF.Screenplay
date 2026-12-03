import { getFeaturesAndScenariosProvider } from "../../../ts/FeaturesAndScenarios";
import { ScreenplayReport } from "../../../ts/ReportLoader";
import { DetailsPaneProps } from "../../DetailsPane";
import { FeaturesAndScenarios } from "../../Navigation";
import { MainContentState } from "../MainContentState";

export interface ChoosesMainContent {
    getMainContent(state : MainContentState) : Element;
}

export class FeaturesAndScenariosProvider implements ChoosesMainContent {
    getMainContent(state : MainContentState): Element {
        if(state.viewMode != FeaturesAndScenarios) throw new Error('Unsupported navigation/view mode');

        const featuresAndScenarios = getFeaturesAndScenariosProvider().getFeaturesAndScenarios(state.report);
        return (
            <>
        <FeaturesAndScenariosLister {...featuresAndScenarios} />);
        
        </>
        );
    }
}



export const getMainContentChooser : () => ChoosesMainContent = () => {
    return new FeaturesAndScenariosProvider();
}