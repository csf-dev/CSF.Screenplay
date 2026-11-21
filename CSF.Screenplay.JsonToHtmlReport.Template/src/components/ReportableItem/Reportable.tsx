import { ReportableModel } from "../../ts/ReportLoader";

export const Reportable = (props : ReportableModel) => {
    return (
        <li class="collapsed reportable">
            <div class="report">Report text</div>
            <div class="result">Result</div>
            <div class="error">This step failed<i>; the exception and stack trace are available in the details view.</i></div>
            <button class="toggleDetails"><i>Details</i></button>
            <aside aria-label="Reportable details" class="reportableDetails">
                <section class="properties">
                    <h5>Properties</h5>
                    <table>
                        <colgroup>
                            <col class="property" />
                            <col class="value" />
                        </colgroup>
                        <tbody>
                            <tr>
                                <th>Kind</th>
                                <td class="kind">ActorCreatedReport</td>
                            </tr>
                            <tr>
                                <th>Phase</th>
                                <td class="phase">Given</td>
                            </tr>
                            <tr>
                                <th>.NET type</th>
                                <td class="dotnetType">Not applicable</td>
                            </tr>
                        </tbody>
                    </table>
                </section>
                <section class="assets">
                    <h5>Assets</h5>
                    <ul></ul>
                </section>
                <section class="exception">
                    <h5>Exception</h5>
                    <code></code>
                </section>
            </aside>
            <ol class="reportableList collapsible"></ol>
        </li>
    );
}