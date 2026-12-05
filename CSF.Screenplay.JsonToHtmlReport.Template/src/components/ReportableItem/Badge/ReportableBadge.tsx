import { ReportableModel } from "../../../ts/AugmentedScreenplayReport";
import './ReportableBadge.scss';


export const ReportableBadge = (props : ReportableModel) => {
    const summary = getTitle(props);
    return (
        <div class={`badge ${props.Kind}`} role="img" title={summary} aria-label={summary}>
            {getErrorBadge(props)}
            {getAssetsBadge(props)}
        </div>
    );
}

const getTitle = (reportable : ReportableModel) => {
    const titleParts = [reportable.humanReadableKind];
    if(reportable.hasOwnException) titleParts.push('failed with an exception');
    if(reportable.hasAssets) titleParts.push('produced one or more assets');
    return titleParts.join(', ');
}

const getErrorBadge = (reportable : ReportableModel) => {
    return reportable.hasOwnException
        ? (<i class="error" aria-hidden="true"></i>)
        : null;
}

const getAssetsBadge = (reportable : ReportableModel) => {
    return reportable.hasAssets
        ? (<i class="assets" aria-hidden="true"></i>)
        : null;
}
