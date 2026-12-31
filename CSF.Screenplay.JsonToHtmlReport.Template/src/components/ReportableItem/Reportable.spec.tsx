import { describe, test, expect } from 'vitest';
import {render, screen} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import {
    actorCreatedReportKind,
    actorGainedAbilityReportKind,
    actorSpotlitReportKind,
    performableReportKind,
    spotlightTurnedOffReportKind,
    ReportableModel as RawReportableModel
} from '../../ts/ReportLoader';
import { Reportable } from './Reportable';
import { FeaturesAndScenariosProps } from '../FeaturesAndScenariosLister';
import { ReportableModel } from '../../ts/ReportModels';
import { SummaryData } from '../../ts/ScenarioAggregator';
import { AugmentedScreenplayReport } from '../../ts/ReportModels/AugmentedScreenplayReport';

describe('The reportable item component', () => {
    const getMinimalReportable : () => RawReportableModel = () => ({Actor: '', Kind: actorCreatedReportKind, Report: 'Foo bar baz', Started: ''});
    const getProps : (r : RawReportableModel) => FeaturesAndScenariosProps<ReportableModel> = rawReportable => ({
        context: {
            collapseByKey: k => {},
            expandByKey: k => {},
            expandedKeys: new Set<string>(),
            toggleExpandedByKey: k => {},
            selectedItemKey: 'def',
            setSelectedItemKey: k => {}
        },
        featuresAndScenarios: {featuresAndScenarios: {features: {}, noFeatureScenarios: {itemKey: 'def', scenarios: []}}, summary: null as unknown as SummaryData},
        shared: {detailsPaneExpanded: false, report: null as unknown as AugmentedScreenplayReport, setDetailsPaneExpanded: () => {}, setViewMode: () => {}, showLitebox: () => {}, viewMode: 'Features and scenarios'},
        item: new ReportableModel(rawReportable)
    });

    test.for([
        [actorCreatedReportKind],
        [actorGainedAbilityReportKind],
        [actorSpotlitReportKind],
        [spotlightTurnedOffReportKind],
        [performableReportKind],
    ])('should have a class matching its reportable kind: %s', ([kind]) => {
        const rawReportable = {...getMinimalReportable(), Kind: kind} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).toContain(kind);
    })

    test('should not have a class indicating it is collapsed if it is expanded', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Reportables: [getMinimalReportable()]} as RawReportableModel;
        const props = getProps(rawReportable);
        props.context.expandedKeys.add(props.item.itemKey);
        render(<Reportable {...props} />);
        const element = screen.queryAllByRole('treeitem', {name: 'Foo bar baz'});
        expect(element[0].classList).not.toContain('collapsed');
    })

    test('should have a class indicating it is collapsed if it is', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Reportables: [getMinimalReportable()]} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).toContain('collapsed');
    })

    test('should not have a class indicating it is non-collapsible if it has children', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Reportables: [getMinimalReportable()]} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).not.toContain('non_collapsible');
    })

    test('should have a class indicating it is non-collapsible if it has no children', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).toContain('non_collapsible');
    })

    test('should have a class indicating it is selected if it is', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel;
        const props = getProps(rawReportable);
        props.context.detailItemKey = props.item.itemKey;
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).toContain('selected');
    })

    test('should not have a class indicating it is selected if it is not', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('treeitem', {name: 'Foo bar baz'});
        expect(element.classList).not.toContain('selected');
    })

    test('should show a result if it has one', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Result: 'The result', HasResult: true} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('note', {name: 'The result of the current performable'});
        expect(element.textContent).toBe('The result');
    })

    test('should not show a result if it does not have one', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Result: 'The result', HasResult: false} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.queryByRole('note', {name: 'The result of the current performable'});
        expect(element).not.toBeInTheDocument();
    })

    test('should show an error if it has one', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind, Exception: 'Oh dear'} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.getByRole('note', {name: 'Error notice'});
        expect(element).toBeInTheDocument();
    })

    test('should not show an error if it does not have one', () => {
        const rawReportable = {...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel;
        const props = getProps(rawReportable);
        render(<Reportable {...props} />);
        const element = screen.queryByRole('note', {name: 'Error notice'});
        expect(element).not.toBeInTheDocument();
    })
});