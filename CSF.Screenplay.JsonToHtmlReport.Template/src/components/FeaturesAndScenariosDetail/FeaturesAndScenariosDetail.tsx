import { FeaturesAndScenariosData } from "../../ts/ScenarioAggregator";
import { FeaturesAndScenariosContext } from "../FeaturesAndScenariosLister";
import { getAllReportables } from "./getAllReportables";
import { ContentProps } from "../MainContent";
import { AssetsList } from "./AssetsList";
import { BasicDetail } from "./BasicDetail";
import { Exception } from "./Exception";
import './FeaturesAndScenariosDetail.scss';
import { DetailsSection } from "../DetailsPane";
import { GeneralControls } from "./GeneralControls";

export type FeaturesAndScenariosDetailProps = ContentProps<FeaturesAndScenariosData> & {
    context : FeaturesAndScenariosContext,
}

export const FeaturesAndScenariosDetail = (props : FeaturesAndScenariosDetailProps) => {
    return (
        <>
            <GeneralControls collapseAll={props.context.collapseAll}
                             expandAll={props.context.expandToLevel}
                             setScenarioFilter={props.context.setScenarioFilter}
                             scenarioFilter={props.context.scenarioFilter}
                             showHiddenPerformables={props.shared.showHiddenPerformables}
                             setShowHiddenPerformables={props.shared.setShowHiddenPerformables} />
            <DetailsSection Heading="Reportable" Id="reportableDetails" InitiallyExpanded={true} Classes={['reportable_detail']}>
                {getCurrentReportableContent(props)}
            </DetailsSection>
        </>
    );
}

const nothingToReport = (<p><em class="no_selection">Select a reportable to see its details</em></p>);

const getCurrentReportableContent = (props : FeaturesAndScenariosDetailProps) => {
    if(!props.context.detailItemKey)
        return nothingToReport;

    const allReportables = getAllReportables(props.shared.report);
    const reportable = allReportables.get(props.context.detailItemKey);
    if(!reportable) return nothingToReport;

    return (
        <>
            {BasicDetail(reportable)}
            {reportable.hasAssets ? <AssetsList reportable={reportable} shared={props.shared} /> : null}
            {reportable.Exception ? Exception(reportable) : null}
        </>
    )
}