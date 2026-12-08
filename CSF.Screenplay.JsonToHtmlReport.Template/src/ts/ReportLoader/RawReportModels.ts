import { Collapsible } from "../ReportModels";

/**
 * This type and those which are used in its object graph should be kept in-sync with the C# types of the same names.
 * Those are found in the `CSF.Screenplay` project, in the directory `ReportModel`.
 */
export interface ScreenplayReport {
    get Metadata() : ReportMetadata,
    get Performances() : PerformanceReport[]
}

export interface ReportMetadata {
    get Timestamp() : string,
    get ReportVersion() : string,
}

export const
    notStartedOutcome = 'NotStarted',
    inProgressOutcome = 'InProgress',
    successOutcome = 'Success',
    failedOutcome = 'Failed',
    completedOutcome = 'Completed';

/**
 * Corresponds to the C# enum of the same name.
 */
export type PerformanceState = typeof notStartedOutcome
                             | typeof inProgressOutcome
                             | typeof successOutcome
                             | typeof failedOutcome
                             | typeof completedOutcome;

export interface PerformanceReport {
    get NamingHierarchy() : IdentifierAndNameModel[],
    get Outcome() : PerformanceState,
    get Reportables() : ReportableModel[],
    get Started() : string,
}

export interface IdentifierAndNameModel {
    get Id() : string | null,
    get Name() : string | null,
    get IsGeneratedId() : boolean
}

export const
    actorCreatedReportKind = 'ActorCreatedReport',
    actorGainedAbilityReportKind = 'ActorGainedAbilityReport',
    actorSpotlitReportKind = 'ActorSpotlitReport',
    spotlightTurnedOffReportKind = 'SpotlightTurnedOffReport',
    performableReportKind = 'PerformableReport';

interface ReportableModelBase extends Collapsible {
    get Report() : string,
    get Actor() : string,
    get Started() : string,
}

export interface ActorCreatedReport extends ReportableModelBase {
    get Kind() : typeof actorCreatedReportKind
}

export interface ActorGainedAbilityReport extends ReportableModelBase {
    get Kind() : typeof actorGainedAbilityReportKind
}

export interface ActorSpotlitReport extends ReportableModelBase {
    get Kind() : typeof actorSpotlitReportKind
}

export interface SpotlightTurnedOffReport extends ReportableModelBase {
    get Kind() : typeof spotlightTurnedOffReportKind
}

export interface PerformableReport extends ReportableModelBase {
    get Kind() : typeof performableReportKind,
    get Type() : string,
    get Phase() : string,
    get Ended() : string,
    get Result() : string,
    get HasResult() : boolean,
    get Exception() : string,
    get ExceptionIsBubbling() : boolean,
    get Assets() : PerformableAsset[],
    get Reportables() : ReportableModel[]
}

export interface PerformableAsset {
    get ContentType() : string,
    get Path() : string | null,
    get Data() : string | null,
    get Name() : string,
    get Summary() : string
}

export type ReportableModel =
    | ActorCreatedReport
    | ActorGainedAbilityReport
    | ActorSpotlitReport
    | SpotlightTurnedOffReport
    | PerformableReport;
    
export type ReportableKind = ReportableModel['Kind'];
