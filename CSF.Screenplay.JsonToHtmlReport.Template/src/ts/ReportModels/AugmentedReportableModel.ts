import {
    actorCreatedReportKind,
    actorGainedAbilityReportKind,
    actorSpotlitReportKind,
    PerformableReport,
    performableReportKind,
    ReportableModel,
    spotlightTurnedOffReportKind
} from "../ReportLoader";    
import { AugmentedPerformableAsset } from "./AugmentedPerformableAsset";
import { Collapsible } from "./Collapsible";
import { HasReportables } from "./HasReportables";
import { hyphenateDotNetName } from "./hyphenateDotNetName";
import { v4 as uuid } from 'uuid';

export class AugmentedReportableModel implements Collapsible, HasReportables {
    readonly #reportable: ReportableModel;
    readonly #containedReportables: readonly AugmentedReportableModel[];
    readonly #assets: readonly AugmentedPerformableAsset[];
    readonly #key : string;
    readonly #parent : AugmentedReportableModel | null;

    get Kind() { return this.#reportable.Kind; }
    get humanReadableKind() {
        switch (this.#reportable.Kind) {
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
    get Report() { return this.#reportable.Report; }
    get Actor() { return this.#reportable.Actor; }
    get Started() { return this.#reportable.Started; }
    get itemKey() { return this.#key; }
    get Type() { return isPerformable(this.#reportable)? this.#reportable.Type : null; }
    get hyphenatedType() { return hyphenateDotNetName(this.Type); }
    get isPerformable() { return isPerformable(this.#reportable); }
    get Phase() : string | null {
        if(isPerformable(this.#reportable) && !!this.#reportable.Phase) return this.#reportable.Phase;
        return this.#parent?.Phase || null;
    }
    get hasPhase() : boolean { return !!this.Phase; }
    get Ended() { return isPerformable(this.#reportable) ? this.#reportable.Ended : null; }
    get Result() { return isPerformable(this.#reportable) ? this.#reportable.Result : null; }
    get HasResult() { return isPerformable(this.#reportable) ? this.#reportable.HasResult : false; }
    get Exception() { return isPerformable(this.#reportable) ? this.#reportable.Exception : null; }
    get ExceptionIsBubbling() { return isPerformable(this.#reportable) ? this.#reportable.ExceptionIsBubbling : false; }
    get hasOwnException() { return !!this.Exception && !this.ExceptionIsBubbling; }
    get Assets() { return this.#assets; }
    get hasAssets() { return this.#assets.length; }
    get Reportables() { return this.#containedReportables; }
    get hasReportables() { return this.#containedReportables.length > 0; }

    constructor(reportable: ReportableModel, parent : AugmentedReportableModel | null = null) {
        this.#reportable = reportable;
        this.#containedReportables = isPerformable(reportable) && reportable.Reportables?.length
            ? reportable.Reportables.map(x => new AugmentedReportableModel(x, this))
            : [];
        this.#assets = isPerformable(reportable) && reportable.Assets?.length
            ? reportable.Assets.map(x => new AugmentedPerformableAsset(x))
            : [];
        this.#key = uuid();
        this.#parent = parent;
    }
}


const isPerformable: (m: ReportableModel) => m is PerformableReport = (model) => {
    return model.Kind == performableReportKind;
};

