import { ReportableModel } from "../../../ts/ReportModels";
import { DetailLine } from "./DetailLine";
import { formatTime } from "../../../ts";

export const BasicDetail = (props : ReportableModel) => {
    return (
        <>
            <h4>Report</h4>
            <p class="reportText">{props.Report}</p>
            <h4>Properties</h4>
            <table class="reportableProperties">
                <colgroup>
                    <col class="property" />
                    <col class="value" />
                </colgroup>
                <tbody>
                    <DetailLine heading="Kind" class="kind" value={props.humanReadableKind} />
                    { props.hasPhase ? <DetailLine heading="Phase" class="phase" value={props.Phase!} /> : null }
                    { props.Type ? <DetailLine heading=".NET type" class="dotnetType" value={props.hyphenatedType!} /> : null }
                    { props.totalTicks != null ? <DetailLine heading="Total time" class="totalTime" value={formatTime(props.totalTicks)} /> : null }
                    { props.ownTicks != null ? <DetailLine heading="Own time" class="ownTime" value={formatTime(props.ownTicks)} /> : null }
                </tbody>
            </table>
        </>
    );
}


