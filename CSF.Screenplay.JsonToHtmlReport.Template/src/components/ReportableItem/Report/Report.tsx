import { ReportableModel } from "../../../ts/ReportModels";
import { FeaturesAndScenariosContext } from "../../FeaturesAndScenariosLister";
import './Report.scss';

export type ReportProps = {
    reportable : ReportableModel;
    collapsibleContext : FeaturesAndScenariosContext;
}

export const Report = (props : ReportProps) => {
    const reportClass = ['report'];
    if(props.reportable.hasPhase) {
        reportClass.push('hasPhase', `phase_${props.reportable.Phase}`);
    }
    const selectHandler : () => void = props.reportable.hasReportables
        ? () => {
            props.collapsibleContext.setSelectedItemKey(props.reportable.itemKey);
            props.collapsibleContext.toggleExpandedByKey(props.reportable.itemKey);
        }
        : () => props.collapsibleContext.setSelectedItemKey(props.reportable.itemKey);
    const reportableTitle = props.reportable.hasReportables ? 'This task is composed of lower-level items; click/tap to expand/collapse' : undefined;
    return <div className={reportClass.join(' ')}
                onClick={selectHandler}
                title={reportableTitle}
                tabIndex={-1}
                role="button">{props.reportable.Report}</div>
}