import { ReportableModel } from "../../ts/ReportLoader";
import { isPerformableReport } from "./isPerformableReport";
import './Reportable.scss';
import { FeaturesAndScenariosProps, FeaturesAndScenariosContext } from "../FeaturesAndScenariosLister";
import { ReportableBadge } from "./Badge";

export const Reportable = (props : FeaturesAndScenariosProps<ReportableModel>) => {
    const containsSubordinateReportables = isPerformableReport(props) && props.Reportables?.length;
    const reportableTitle = containsSubordinateReportables ? 'This task is composed of lower-level items; click/tap to expand/collapse' : undefined;
    const isExpanded = props.context.expandedKeys.has(props.item.itemKey);
    const isSelected = props.context.selectedReportableKey == props.item.itemKey;
    return (
        <li className={getReportableClasses(props.item, isExpanded, isSelected).join(' ')}
            title={reportableTitle}
            aria-current={isSelected}>
            <ReportableBadge {...props.item} />
            {getReport(props.item, props.context)}
            {getResult(props.item)}
            {getError(props.item)}
            {getReportables(props, isExpanded)}
        </li>
    );
}

const getReportableClasses = (reportable : ReportableModel, isExpanded : boolean, isSelected : boolean) => {
    const reportableClasses = ['reportable', reportable.Kind];
    if(!isPerformableReport(reportable) || !reportable.Reportables?.length) reportableClasses.push('non_collapsible');
    else if(!isExpanded) reportableClasses.push('collapsed');
    if(isSelected) reportableClasses.push('selected');
    return reportableClasses;
}

const getReport = (reportable : ReportableModel, collapsibleContext : FeaturesAndScenariosContext) => {
    const reportClass = ['report'];
    let clickEvent : () => void = () => collapsibleContext.setSelectedReportableKey(reportable.itemKey);
    if(isPerformableReport(reportable)) {
        if(reportable.Phase) {
            reportClass.push('hasPhase');
            reportClass.push(`phase_${reportable.Phase}`);
        }
        clickEvent = () => {
            collapsibleContext.setSelectedReportableKey(reportable.itemKey);
            collapsibleContext.toggleExpandedByKey(reportable.itemKey);
        };
    }
    return <div className={reportClass.join(' ')} onClick={clickEvent}>{reportable.Report}</div>
}

const getResult = (reportable : ReportableModel) => {
    if(!isPerformableReport(reportable)) return null;
    if(!reportable.Result) return null;
    return (<div class="result">{reportable.Result}</div>);
}

const getError = (reportable : ReportableModel) => {
    if(!isPerformableReport(reportable)) return null;
    if(!reportable.Exception) return null;
    if(reportable.ExceptionIsBubbling) return <div class="error bubbling">This step failed<i> due to a failure in a subordinate step.</i></div>
    return (<div class="error">This step failed<i>; the exception and stack trace are available in the details view.</i></div>);
}

const getReportables = (props : FeaturesAndScenariosProps<ReportableModel>, isExpanded : boolean) => {
    if(!isPerformableReport(props.item)) return null;
    if(!props.item.Reportables?.length) return null;
    if(!isExpanded) return null;

    return (
        <ol class="reportableList" role="list">
            {props.item.Reportables.map(x => {
                <Reportable context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
            })}
        </ol>
        );
}


            // <button class="toggleDetails"><i>Details</i></button>
            // <aside aria-label="Reportable details" class="reportableDetails">
            //     <section class="properties">
            //         <h5>Properties</h5>
            //         <table>
            //             <colgroup>
            //                 <col class="property" />
            //                 <col class="value" />
            //             </colgroup>
            //             <tbody>
            //                 <tr>
            //                     <th>Kind</th>
            //                     <td class="kind">ActorCreatedReport</td>
            //                 </tr>
            //                 <tr>
            //                     <th>Phase</th>
            //                     <td class="phase">Given</td>
            //                 </tr>
            //                 <tr>
            //                     <th>.NET type</th>
            //                     <td class="dotnetType">Not applicable</td>
            //                 </tr>
            //             </tbody>
            //         </table>
            //     </section>
            //     <section class="assets">
            //         <h5>Assets</h5>
            //         <ul></ul>
            //     </section>
            //     <section class="exception">
            //         <h5>Exception</h5>
            //         <code></code>
            //     </section>
            // </aside>