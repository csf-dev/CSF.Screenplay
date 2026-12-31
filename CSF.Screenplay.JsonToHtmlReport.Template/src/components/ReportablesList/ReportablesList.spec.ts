import {describe, test, expect} from 'vitest';
import {render, screen} from '@testing-library/preact';
import {ReportablesList} from './ReportablesList';
import { ActorCreatedReport, PerformableReport, performableReportKind, PerformanceReport } from '../../ts/ReportLoader/RawReportModels';
import { AugmentedPerformanceReport } from '../../ts/ReportModels/AugmentedPerformanceReport';
import { FeaturesAndScenariosContext, FeaturesAndScenariosProps } from '../FeaturesAndScenariosLister';
import { SharedContentState } from '../MainContent';

describe('The reportables list component', () => {
    const getMinimalProps : (p? : PerformanceReport | null) => FeaturesAndScenariosProps<AugmentedPerformanceReport> = (performance = null) => ({
        item: new AugmentedPerformanceReport(performance || getMinimalPerformance()),
        context: {selectedReportableKey: '', setSelectedReportableKey: () => {}, expandedKeys: new Set<string>(['xyz']), expandByKey: k => {}, collapseByKey: k => {}, toggleExpandedByKey: k => {}} as unknown as FeaturesAndScenariosContext,
        shared: {viewMode: 'Features and scenarios', showLitebox: i => {}, setViewMode: v => {}, detailsPaneExpanded: false, setDetailsPaneExpanded: e => {}, report: null!, showHiddenPerformables: false} as unknown as SharedContentState,
        featuresAndScenarios: null!
    });

    const getMinimalPerformance : () => PerformanceReport = () => ({
        Reportables: [{Report: 'Report 1'} as ActorCreatedReport, {Report: 'Report 2'} as ActorCreatedReport],
        Started: '',
        Outcome: 'Success',
        NamingHierarchy: []
    });

    test('should show a reportable list item per scenario if it is expanded', () => {
        const props = getMinimalProps();
        render(ReportablesList(props));
        const listItems = screen.getByRole('group', { name: 'List of reportable items' }).children;
        expect(listItems.length).toBe(2);
    });

    test('should omit a reportable if it is hidden', () => {
        const performance = getMinimalPerformance();
        (<any>performance.Reportables[0]).Kind = performableReportKind;
        (<any>performance.Reportables[0]).Hidden = true;
        const props = getMinimalProps(performance);
        render(ReportablesList(props));
        const listItems = screen.getByRole('group', { name: 'List of reportable items' }).children;
        expect(listItems.length).toBe(1);
    });

    test('should not omit a reportable if it is hidden but hidden reportables are to be shown', () => {
        const performance = getMinimalPerformance();
        (<any>performance.Reportables[0]).Kind = performableReportKind;
        (<any>performance.Reportables[0]).Hidden = true;
        const props = getMinimalProps(performance);
        props.shared.showHiddenPerformables = true;
        render(ReportablesList(props));
        const listItems = screen.getByRole('group', { name: 'List of reportable items' }).children;
        expect(listItems.length).toBe(2);
    });
});
