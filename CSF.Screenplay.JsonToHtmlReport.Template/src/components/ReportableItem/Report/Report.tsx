import { ReportableModel } from "../../../ts/ReportModels";
import { FeaturesAndScenariosContext } from "../../FeaturesAndScenariosLister";
import { toKeyPressHandler } from '../../../ts'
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
            props.collapsibleContext.setSelectedReportableKey(props.reportable.itemKey);
            props.collapsibleContext.toggleExpandedByKey(props.reportable.itemKey);
        }
        : () => props.collapsibleContext.setSelectedReportableKey(props.reportable.itemKey);
    const reportableTitle = props.reportable.hasReportables ? 'This task is composed of lower-level items; click/tap to expand/collapse' : undefined;
    return <div className={reportClass.join(' ')}
                onClick={selectHandler}
                onKeyPress={toKeyPressHandler(selectHandler)}
                title={reportableTitle}
                tabIndex={0}
                role="button"
                aria-label="The report text">{props.reportable.Report}</div>
}