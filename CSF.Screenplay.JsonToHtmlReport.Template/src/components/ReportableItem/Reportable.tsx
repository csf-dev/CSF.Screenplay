import { ReportableModel } from "../../ts/ReportLoader";
import { isPerformableReport } from "./isPerformableReport";

export const Reportable = (props : ReportableModel) => {
    return (
        <li className={`reportable ${props.Kind}`}>
            <div class="report">{props.Report}</div>
            {getResult(props)}
            {getError(props)}
            {getReportables(props)}
        </li>
    );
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

const getReportables = (reportable : ReportableModel) => {
    if(!isPerformableReport(reportable)) return null;
    if(!reportable.Reportables?.length) return null;
    return (<ol class="reportableList collapsible">{reportable.Reportables.map(x => Reportable(x))}</ol>);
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