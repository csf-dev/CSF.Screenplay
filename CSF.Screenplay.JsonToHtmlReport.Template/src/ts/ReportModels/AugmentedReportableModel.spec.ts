import { describe, test, expect } from 'vitest';
import { AugmentedReportableModel } from './AugmentedReportableModel';
import {
    actorCreatedReportKind,
    actorGainedAbilityReportKind,
    actorSpotlitReportKind,
    performableReportKind,
    spotlightTurnedOffReportKind
} from "../ReportLoader";

const getMinimalReportable = () => ({Kind: performableReportKind, Report: '', Actor: '', Started: '', itemKey: ''});

describe('The augmented Reportable Model', () => {
    test.for([
        ['Actor created', actorCreatedReportKind],
        ['Actor gained ability', actorGainedAbilityReportKind],
        ['Actor put into the spotlight', actorSpotlitReportKind],
        ['Spotlight turned off', spotlightTurnedOffReportKind],
        ['Actor executed a performable', performableReportKind],
        ['A reportable', 'UnknownReportKind'],
    ])('should return \'%s\' from humanReadableKind, for the report kind \'%s\'', ([expected, input]) => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: input as any, });
        expect(sut.humanReadableKind).toBe(expected);
    });

    test.for([
        ['Type'],
        ['Result'],
        ['Exception']
    ])('should return the value from %s when it is a performable report', ([prop]) => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, [prop]: 'Value'} as any) as any;
        expect(sut[prop]).toBe('Value');
    });

    test('should return the value from Ended when it is a performable report', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Ended: '00:00:00.1000000'} as any) as any;
        expect(sut.Ended).toBe('00:00:00.1000000');
    });

    test.for([
        ['Type'],
        ['Ended'],
        ['Result'],
        ['Exception']
    ])('should return null from %s when it is not a performable report', ([prop]) => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: actorCreatedReportKind, [prop]: 'Value'} as any) as any;
        expect(sut[prop]).toBeNull();
    });

    test('should return true from HasResult when it is a performable report and has a result', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, HasResult: true} as any) as any;
        expect(sut.HasResult).toBe(true);
    });

    test('should return false from HasResult when it is not a performable report', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: actorCreatedReportKind, HasResult: true} as any) as any;
        expect(sut.HasResult).toBe(false);
    });

    test('should return true from ExceptionIsBubbling when it is a performable report and has a bubbling exception', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, ExceptionIsBubbling: true} as any) as any;
        expect(sut.ExceptionIsBubbling).toBe(true);
    });

    test('should return false from ExceptionIsBubbling when it is not a performable report', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: actorCreatedReportKind, ExceptionIsBubbling: true} as any) as any;
        expect(sut.ExceptionIsBubbling).toBe(false);
    });

    test('should return true from hasOwnException when it is a performable report and has a non-bubbling exception', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), ExceptionIsBubbling: false, Exception: 'Boom!'} as any) as any;
        expect(sut.hasOwnException).toBe(true);
    });

    test('should return false from hasOwnException when it has no exception', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), ExceptionIsBubbling: false, Exception: null} as any) as any;
        expect(sut.hasOwnException).toBe(false);
    });

    test('should return false from hasOwnException when its exception is bubbling', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), ExceptionIsBubbling: true, Exception: 'Boom!'} as any) as any;
        expect(sut.hasOwnException).toBe(false);
    });

    test('should return a hyphenated name from hyphenatedType when the type is a .NET type name', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Type: 'Foo.Bar.Baz'} as any);
        expect(sut.hyphenatedType).toBe('Foo.\u00adBar.\u00adBaz');
    });

    test('should return true from isPerformable if the item is a performable report', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any);
        expect(sut.isPerformable).toBe(true);
    });

    test.for([
        [actorCreatedReportKind],
        [actorGainedAbilityReportKind],
        [actorSpotlitReportKind],
        [spotlightTurnedOffReportKind],
    ])('should return true from isPerformable if the item is of kind \'%s\'', ([kind]) => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: kind} as any);
        expect(sut.isPerformable).toBe(false);
    });

    test('should return the Phase from a reportable if it has an explicitly-set one', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'Given'} as any);
        expect(sut.Phase).toBe('Given');
    });

    test('should return the Phase from a reportable\'s parent if it does not have one, but the parent does', () => {
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'When'} as any);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.Phase).toBe('When');
    });

    test('should return the Phase from a reportable\'s grandparent if it nor its parent have one, but the grandparent does', () => {
        const grandparent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'Then'} as any);
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, grandparent);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.Phase).toBe('Then');
    });

    test('should return a null Phase if the reportable nor its parent has one', () => {
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.Phase).toBeNull();
    });

    test('should return true from hasPhase if it has an explicitly-set one', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'Given'} as any);
        expect(sut.hasPhase).toBe(true);
    });

    test('should return true from hasPhase if it does not have one, but the parent does', () => {
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'When'} as any);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.hasPhase).toBe(true);
    });

    test('should return true from hasPhase if it nor its parent have one, but the grandparent does', () => {
        const grandparent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Phase: 'Then'} as any);
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, grandparent);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.hasPhase).toBe(true);
    });

    test('should return true from hasPhase if the reportable nor its parent has one', () => {
        const parent = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any);
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind} as any, parent);
        expect(sut.hasPhase).toBe(false);
    });

    test.for([
        {expected: 1000000, start: '00:00:00.300', end: '00:00:00.400'},
        {expected: 505550, start: '00:00:00.35', end: '00:00:00.400555'},
        {expected: 50505550, start: '00:00:05.35', end: '00:00:10.400555'}
    ])('should return $expected from totalTicks if the start ticks is $start and the end ticks is $end', (testCase) => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Started: testCase.start, Ended: testCase.end} as any);
        expect(sut.totalTicks).toBe(testCase.expected);
    });

    test('should return null from totalTicks if the end ticks is null', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Started: '00:00:00.50'} as any);
        expect(sut.totalTicks).toBeNull();
    });

    test('should return null from totalTicks if the report is not a performable', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: actorCreatedReportKind, Started: '00:00:00.50', Ended: '00:00:00.55'} as any);
        expect(sut.totalTicks).toBeNull();
    });

    test('should return the same amount as its total ticks for ownTicks if it has no child reportables', () => {
        const sut = new AugmentedReportableModel({...getMinimalReportable(), Kind: performableReportKind, Started: 450, Ended: 550} as any);
        expect(sut.ownTicks).toBe(100);
    });


    test('should return its total ticks minus the sum of total ticks for its children for ownTicks', () => {
        const sut = new AugmentedReportableModel({
            ...getMinimalReportable(),
            Kind: performableReportKind,
            Started: 350,
            Ended: 800,
            Reportables: [
                {...getMinimalReportable(), Kind: performableReportKind, Started: 400, Ended: 500},
                {...getMinimalReportable(), Kind: performableReportKind, Started: 500, Ended: 700},
            ]
        } as any);
        expect(sut.ownTicks).toBe(150);
    });
});
