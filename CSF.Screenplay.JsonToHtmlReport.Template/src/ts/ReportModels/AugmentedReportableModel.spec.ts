import { describe, test, expect } from 'vitest';
import { AugmentedReportableModel } from './AugmentedReportableModel';
import {
    actorCreatedReportKind,
    actorGainedAbilityReportKind,
    actorSpotlitReportKind,
    PerformableReport,
    performableReportKind,
    ReportableModel,
    spotlightTurnedOffReportKind
} from "../ReportLoader";

describe('The augmented Reportable Model', () => {
    test.for([
        ['Actor created', actorCreatedReportKind],
        ['Actor gained ability', actorGainedAbilityReportKind],
        ['Actor put into the spotlight', actorSpotlitReportKind],
        ['Spotlight turned off', spotlightTurnedOffReportKind],
        ['Actor executed a performable', performableReportKind],
        ['A reportable', 'UnknownReportKind'],
    ])('should return \'%s\' from humanReadableKind, for the report kind \'%s\'', ([expected, input]) => {
        const sut = new AugmentedReportableModel({Kind: input as any, Report: '', Actor: '', Started: '', itemKey: ''});
        expect(sut.humanReadableKind).toBe(expected);
    });

    test.for([
        ['Type'],
        ['Ended'],
        ['Result'],
        ['Exception']
    ])('should return the value from %s when it is a performable report', ([prop]) => {
        const sut = new AugmentedReportableModel({Kind: performableReportKind, Report: '', Actor: '', Started: '', itemKey: '', [prop]: 'Value'} as any) as any;
        expect(sut[prop]).toBe('Value');
    });

    test.for([
        ['Type'],
        ['Ended'],
        ['Result'],
        ['Exception']
    ])('should return null from %s when it is not a performable report', ([prop]) => {
        const sut = new AugmentedReportableModel({Kind: actorCreatedReportKind, Report: '', Actor: '', Started: '', itemKey: '', [prop]: 'Value'} as any) as any;
        expect(sut[prop]).toBeNull();
    });

    // TODO: More tests required here

});
