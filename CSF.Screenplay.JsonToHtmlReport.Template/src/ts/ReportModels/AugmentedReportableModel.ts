import { parseTicks } from "../parseTicks";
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
    readonly #startTicks : number;
    readonly #endTicks : number | null;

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
    get Hidden() { return isPerformable(this.#reportable) ? this.#reportable.Hidden : false; }

    /**
     * Gets a numeric amount of 100 nanosecond ticks taken by this reportable item.
     * 
     * If this reportable does not have an {@link Ended} time, because it does not represent a performable item,
     * then this property will return `null`.
     * 
     * This property represents the total time for this performable, including the time taken by its contained
     * {@link Reportables}.  For just the time taken by this item, excluding its children, see {@link ownTicks}.
     */
    get totalTicks() : number | null {
        return this.#endTicks != null ? this.#endTicks - this.#startTicks : null;
    }

    /**
     * Gets a numeric amount of 100 nanosecond ticks taken by this reportable item, excluding time spent by its contained {@link Reportables}.
     * 
     * If this reportable does not have an {@link Ended} time, because it does not represent a performable item,
     * then this property will return `null`.
     * 
     * This property represents just the time spent by this performable, excluding the time taken by its contained
     * {@link Reportables}.  For just the total time taken by this item, including its children, see {@link totalTicks}.
     */
    get ownTicks() : number | null {
        const total = this.totalTicks;
        if(total == null) return null;
        const childTicks = this.Reportables.reduce<number>((acc, next) => acc + (next.totalTicks ?? 0) , 0);
        return total - childTicks;
    }

    get children(): Collapsible[] { return [...this.Reportables]; }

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
        this.#startTicks = getTicks(reportable.Started, 0);
        this.#endTicks = isPerformable(reportable) ? getTicks(reportable.Ended, null) : null;
    }
}

const getTicks = <T extends number | null>(value : string | number | null, defaultValue : T) => {
    if(typeof value == 'number') return value;
    if(!value) return defaultValue;
    return parseTicks(value);
}

const isPerformable: (m: ReportableModel) => m is PerformableReport = (model) => {
    return model.Kind == performableReportKind;
};

