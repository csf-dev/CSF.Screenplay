import { ReportableModel } from "../../ts/ReportModels";

export const BasicDetail = (props : ReportableModel) => {
    return (
        <>
            <h4>Name</h4>
            <p>{props.Report}</p>
            <h4>Properties</h4>
            <table>
                <colgroup>
                    <col class="property" />
                    <col class="value" />
                </colgroup>
                <tbody>
                    <DetailLine heading="Kind" class="kind" value={props.humanReadableKind} />
                    { props.hasPhase ? <DetailLine heading="Phase" class="phase" value={props.Phase!} /> : null }
                    { props.Type ? <DetailLine heading=".NET type" class="dotnetType" value={props.hyphenatedType!} /> : null }
                    { props.totalTicks != null ? <DetailLine heading="Total time (ms)" class="totalTime" value={(props.totalTicks / 10_000).toString()} /> : null }
                    { props.ownTicks != null ? <DetailLine heading="Own time (ms)" class="ownTime" value={(props.ownTicks / 10_000).toString()} /> : null }
                </tbody>
            </table>
        </>
    );
}

type DetailLineProps = {
    heading : string,
    class : string,
    value : string
}

const DetailLine = (props : DetailLineProps) => {
    return (
        <tr>
            <th>{props.heading}</th>
            <td class={props.class}>{props.value}</td>
        </tr>
    );
}