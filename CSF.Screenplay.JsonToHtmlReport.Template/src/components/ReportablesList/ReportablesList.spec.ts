import {describe, test, expect} from 'vitest';
import {render, screen} from '@testing-library/preact';
import {ReportablesList} from './ReportablesList';
import { ActorCreatedReport } from '../../ts/ReportLoader/RawReportModels';
import { AugmentedPerformanceReport } from '../../ts/ReportModels/AugmentedPerformanceReport';
import { FeaturesAndScenariosProps } from '../FeaturesAndScenariosLister';

describe('The reportables list component', () => {
    const getMinimalProps : () => FeaturesAndScenariosProps<AugmentedPerformanceReport> = () => ({
        item: new AugmentedPerformanceReport({
            Reportables: [{Report: 'Report 1'} as ActorCreatedReport, {Report: 'Report 2'} as ActorCreatedReport],
            Started: '',
            Outcome: 'Success',
            NamingHierarchy: []
        }),
        context: {selectedReportableKey: '', setSelectedReportableKey: () => {}, expandedKeys: new Set<string>(['xyz']), expandByKey: k => {}, collapseByKey: k => {}, toggleExpandedByKey: k => {}},
        shared: {viewMode: 'Features and scenarios', showLitebox: i => {}, setViewMode: v => {}, detailsPaneExpanded: false, setDetailsPaneExpanded: e => {}, report: null!},
        featuresAndScenarios: null!
    });

    test('should show a scenario list item per scenario if it is expanded', () => {
        const props = getMinimalProps();
        render(ReportablesList(props));
        const listItems = screen.getByRole('list', { name: 'List of reportable items' }).children;
        expect(listItems.length).toBe(2);
    });
});
