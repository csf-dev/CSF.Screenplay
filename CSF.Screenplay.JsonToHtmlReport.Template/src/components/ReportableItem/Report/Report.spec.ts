import {describe, test, expect} from 'vitest';
import { ReportableModel } from '../../../ts/ReportModels';
import { actorCreatedReportKind, performableReportKind, ReportableModel as RawReportableModel } from '../../../ts/ReportLoader';
import { render } from '@testing-library/preact';
import { Report, ReportProps } from './Report';
import { screen } from '@testing-library/preact';

describe('The report text component', () => {
    const getMinimalReportable : () => RawReportableModel = () => ({Actor: '', Kind: actorCreatedReportKind, Report: 'Foo bar baz', Started: '', itemKey: 'abc'});
    const getProps : (r : RawReportableModel) => ReportProps = (reportable) => ({
        reportable: new ReportableModel(reportable),
        collapsibleContext: {
            collapseByKey: k => {},
            expandByKey: k => {},
            expandedKeys: new Set<string>(),
            toggleExpandedByKey: k => {},
            selectedReportableKey: 'abc',
            setSelectedReportableKey: k => {}
        }
    });

    test.for([['Given'],['When'],['Then']])('should have a class indicating the %s phase if it\'s set that way', ([phase]) => {
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind, Phase: phase} as RawReportableModel);
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        expect([...element.classList]).toEqual(['report', 'hasPhase', `phase_${phase}`]);
    })

    test('should have a class without a phase if it doesn\'t have one', () => {
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel);
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        expect([...element.classList]).toEqual(['report']);
    })

    test('should have a title indicating that it has contained reportables if they exist', () => {
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind, Reportables: [getMinimalReportable()]} as RawReportableModel);
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        expect(element.title).toBe('This task is composed of lower-level items; click/tap to expand/collapse');
    })

    test('should not have a title if it has no contained reportables', () => {
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel);
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        expect(element.title).toBe('');
    })

    test('should fire both the selection and toggle expansion events when clicked, if it has contained reportables', () => {
        let [expandedClicked, selectedClicked] = [false, false];
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind, Reportables: [getMinimalReportable()]} as RawReportableModel);
        props.collapsibleContext.toggleExpandedByKey = k => expandedClicked = true;
        props.collapsibleContext.setSelectedReportableKey = k => selectedClicked = true;
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        element.click();
        expect(expandedClicked).toBe(true);
        expect(selectedClicked).toBe(true);
    })

    test('should fire only the selection event when clicked, if it has no contained reportables', () => {
        let [expandedClicked, selectedClicked] = [false, false];
        const props = getProps({...getMinimalReportable(), Kind: performableReportKind} as RawReportableModel);
        props.collapsibleContext.toggleExpandedByKey = k => expandedClicked = true;
        props.collapsibleContext.setSelectedReportableKey = k => selectedClicked = true;
        render(Report(props));
        const element = screen.getByText('Foo bar baz');
        element.click();
        expect(expandedClicked).toBe(false);
        expect(selectedClicked).toBe(true);
    })
});