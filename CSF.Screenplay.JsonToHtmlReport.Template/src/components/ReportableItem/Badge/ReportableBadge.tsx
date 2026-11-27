import {
    actorCreatedReportKind,
    actorGainedAbilityReportKind,
    actorSpotlitReportKind,
    performableReportKind,
    ReportableModel,
    spotlightTurnedOffReportKind
} from "../../../ts/ReportLoader";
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
    const titleParts = [getHumanReadableKind(reportable)];
    if(hasError(reportable)) titleParts.push('failed with an exception');
    if(hasAssets(reportable)) titleParts.push('produced one or more assets');
    return titleParts.join(', ');
}

const getHumanReadableKind = (reportable : ReportableModel) => {
    switch (reportable.Kind) {
    case actorCreatedReportKind:
        return 'Actor created';
    case actorGainedAbilityReportKind:
        return 'Actor gained ability';
    case actorSpotlitReportKind:
        return 'Actor put into the spotlight';
    case spotlightTurnedOffReportKind:
        return 'Spotlight turned off';
    case performableReportKind:
        return 'Actor executed a performable';
    default:
        return 'A reportable';
    }
}

const getErrorBadge = (reportable : ReportableModel) => {
    return hasError(reportable)
        ? (<i class="error" aria-hidden="true"></i>)
        : null;
}

const getAssetsBadge = (reportable : ReportableModel) => {
    return hasAssets(reportable)
        ? (<i class="assets" aria-hidden="true"></i>)
        : null;
}

const hasError = (reportable : ReportableModel) => {
    return reportable.Kind == performableReportKind && reportable.Exception && !reportable.ExceptionIsBubbling;
}

const hasAssets = (reportable : ReportableModel) => {
    return reportable.Kind == performableReportKind && reportable.Assets?.length;
}
