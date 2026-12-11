import { ReportableModel } from "../../../ts/ReportModels";
import './ReportableBadge.scss';

export type ReportableBadgeProps = {
    item : ReportableModel
}

export const ReportableBadge = (props : ReportableBadgeProps) => {
    const summary = getTitle(props.item);
    return (
        <div class={`badge ${props.item.Kind}`} role="img" title={summary} aria-label={summary}>
            {props.item.hasOwnException ? <i class="error" aria-hidden="true"></i> : null}
            {props.item.hasAssets ? <i class="assets" aria-hidden="true"></i> : null}
        </div>
    );
}

const getTitle = (reportable : ReportableModel) => {
    const titleParts = [reportable.humanReadableKind];
    if(reportable.hasOwnException) titleParts.push('failed with an exception');
    if(reportable.hasAssets) titleParts.push('produced one or more assets');
    return titleParts.join(', ');
}
