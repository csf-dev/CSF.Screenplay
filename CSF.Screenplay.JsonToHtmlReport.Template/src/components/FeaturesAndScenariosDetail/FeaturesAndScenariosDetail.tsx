import { FeaturesAndScenariosData } from "../../ts/FeaturesAndScenarios";
import { FeaturesAndScenariosContext } from "../FeaturesAndScenariosLister";
import { getAllReportables } from "../FeaturesAndScenariosLister/getAllReportables";
import { ContentProps } from "../MainContent";
import { AssetsList } from "./AssetsList";
import { BasicDetail } from "./BasicDetail";
import { Exception } from "./Exception";
import './FeaturesAndScenariosDetail.scss';

export type FeaturesAndScenariosDetailProps = ContentProps<FeaturesAndScenariosData> & {
    context : FeaturesAndScenariosContext,
}

export const FeaturesAndScenariosDetail = (props : FeaturesAndScenariosDetailProps) => {
    const allReportables = getAllReportables(props.shared.report);
    if(!props.context.selectedReportableKey)
        return <em class="no_selection">Select a reportable to see its details</em>;

    const reportable = allReportables.get(props.context.selectedReportableKey)!;

    return (
        <section class="reportable_detail">
            <h3>Reportable</h3>
            {BasicDetail(reportable)}
            {reportable.hasAssets ? <AssetsList reportable={reportable} shared={props.shared} /> : null}
            {!!reportable.Exception ? Exception(reportable) : null}
        </section>
    )
}
