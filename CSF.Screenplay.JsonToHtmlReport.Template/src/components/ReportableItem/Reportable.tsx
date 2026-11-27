import { useContext } from "preact/hooks";
import { ReportableModel } from "../../ts/ReportLoader";
import { isPerformableReport } from "./isPerformableReport";
import './Reportable.scss';
import { ExpandedItemIds } from "../FeaturesAndScenariosLister";
import { ControlsCollapsing } from "../../ts/FeaturesAndScenarios";
import { ReportableBadge } from "./Badge";

export const Reportable = (props : ReportableModel) => {
    const containsSubordinateReportables = isPerformableReport(props) && props.Reportables?.length;
    const reportableTitle = containsSubordinateReportables ? 'This task is composed of lower-level items; click/tap to expand/collapse' : '';
    const collapsibleContext = useContext(ExpandedItemIds);
    const isExpanded = collapsibleContext.isExpanded(props);
    return (
        <li className={getReportableClasses(props, isExpanded).join(' ')} title={reportableTitle}>
            <ReportableBadge {...props} />
            {getReport(props, collapsibleContext)}
            {getResult(props)}
            {getError(props)}
            {getReportables(props, isExpanded)}
        </li>
    );
}

const getReportableClasses = (reportable : ReportableModel, isExpanded : boolean) => {
    const reportableClasses = ['reportable', reportable.Kind];
    if(!isPerformableReport(reportable) || !reportable.Reportables?.length) reportableClasses.push('non_collapsible');
    else if(!isExpanded) reportableClasses.push('collapsed');
    return reportableClasses;
}

const getReport = (reportable : ReportableModel, collapsibleContext : ControlsCollapsing) => {
    const reportClass = ['report'];
    let clickEvent : () => void = () => {};
    if(isPerformableReport(reportable)) {
        if(reportable.Phase) {
            reportClass.push('hasPhase');
            reportClass.push(`phase_${reportable.Phase}`);
        }
        clickEvent = () => collapsibleContext.toggleExpanded(reportable);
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

const getReportables = (reportable : ReportableModel, isExpanded : boolean) => {
    if(!isPerformableReport(reportable)) return null;
    if(!reportable.Reportables?.length) return null;

    return (isExpanded ? <ol class="reportableList" role="list">{reportable.Reportables.map(x => (<Reportable {...x} key={x.itemKey} />))}</ol> : null);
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