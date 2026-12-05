import { ReportableModel } from "../../ts/AugmentedScreenplayReport";
import './Reportable.scss';
import { FeaturesAndScenariosProps, FeaturesAndScenariosContext } from "../FeaturesAndScenariosLister";
import { ReportableBadge } from "./Badge";

export const Reportable = (props : FeaturesAndScenariosProps<ReportableModel>) => {
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    const isSelected = props.context.selectedReportableKey == props.item.itemKey;
    return (
        <li className={getReportableClasses(props.item, isExpanded, isSelected).join(' ')}
            aria-current={isSelected}>
            {ReportableBadge(props.item)}
            {getReport(props.item, props.context)}
            {props.item.HasResult ? <div class="result">{props.item.Result}</div> : null}
            {getError(props.item)}
            {getReportables(props, isExpanded)}
        </li>
    );
}

const getReportableClasses = (reportable : ReportableModel, isExpanded : boolean, isSelected : boolean) => {
    const reportableClasses = ['reportable', reportable.Kind];
    if(!reportable.hasReportables) reportableClasses.push('non_collapsible');
    else if(!isExpanded) reportableClasses.push('collapsed');
    if(isSelected) reportableClasses.push('selected');
    return reportableClasses;
}

const getReport = (reportable : ReportableModel, collapsibleContext : FeaturesAndScenariosContext) => {
    const reportClass = ['report'];
    if(reportable.hasPhase) {
        reportClass.push('hasPhase');
        reportClass.push(`phase_${reportable.Phase}`);
    }
    const clickEvent : () => void = reportable.hasReportables
        ? () => {
            collapsibleContext.setSelectedReportableKey(reportable.itemKey);
            collapsibleContext.toggleExpandedByKey(reportable.itemKey);
        }
        : () => collapsibleContext.setSelectedReportableKey(reportable.itemKey);
    const reportableTitle = reportable.hasReportables ? 'This task is composed of lower-level items; click/tap to expand/collapse' : undefined;
    return <div className={reportClass.join(' ')} onClick={clickEvent} title={reportableTitle}>{reportable.Report}</div>
}


const getError = (reportable : ReportableModel) => {
    if(!reportable.Exception) return null;
    return reportable.hasOwnException
        ? <div class="error">This step failed<i>; the exception and stack trace are available in the details view.</i></div>
        : <div class="error bubbling">This step failed<i> due to a failure in a subordinate step.</i></div>;
}

const getReportables = (props : FeaturesAndScenariosProps<ReportableModel>, isExpanded : boolean) => {
    if(!props.item.hasReportables || !isExpanded) return null;

    return (
        <ol class="reportableList" role="list">
            {props.item.Reportables.map(x => {
                return <Reportable context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />;
            })}
        </ol>
        );
}
