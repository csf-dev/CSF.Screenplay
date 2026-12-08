import {describe,test, expect} from 'vitest';
import {render, screen} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import {Scenario} from './Scenario';
import { AugmentedIdentifierAndNameModel } from '../../ts/ReportModels/AugmentedIdentifierAndNameModel';
import { FeatureContainer, ScenarioContainer } from '../../ts/ScenarioAggregator';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { AugmentedPerformanceReport } from '../../ts/ReportModels/AugmentedPerformanceReport';
import { ActorCreatedReport } from '../../ts/ReportLoader/RawReportModels';

describe('The scenario component', () => {
    const getMinimalProps : () => FeaturesAndScenariosProps<ScenarioContainer> = () => ({
        item: {
            scenario: new AugmentedIdentifierAndNameModel({Id: '', IsGeneratedId: false, Name: 'Sample scenario'}),
            itemKey: 'xyz',
            performance: new AugmentedPerformanceReport({Reportables: [], Started: '', Outcome: 'Success', NamingHierarchy: []})
        },
        context: {selectedReportableKey: '', setSelectedReportableKey: () => {}, expandedKeys: new Set<string>(['xyz']), expandByKey: k => {}, collapseByKey: k => {}, toggleExpandedByKey: k => {}},
        shared: {viewMode: 'Features and scenarios', showLitebox: i => {}, setViewMode: v => {}, detailsPaneExpanded: false, setDetailsPaneExpanded: e => {}, report: null!},
        featuresAndScenarios: null!
    });

    test('should have class \'scenario collapsed\' if it is collapsed', () => {
        const props = getMinimalProps();
        props.item = {...props.item, itemKey: 'abc'};
        render(Scenario(props));
        const listItem = screen.getByRole('heading', { level: 4, name: 'Sample scenario' }).closest('li');
        expect(listItem).toHaveClass('scenario', 'collapsed');
    });

    test('should not have class \'collapsed\' if it is expanded', () => {
        const props = getMinimalProps();
        render(Scenario(props));
        const listItem = screen.getByRole('heading', { level: 4, name: 'Sample scenario' }).closest('li');
        expect(listItem).not.toHaveClass('collapsed');
    });

    test('should have class \'failed\' if it failed', () => {
        const props = getMinimalProps();
        props.item.performance = new AugmentedPerformanceReport({Reportables: [], Started: '', Outcome: 'Failed', NamingHierarchy: []});
        render(Scenario(props));
        const listItem = screen.getByRole('heading', { level: 4, name: 'Sample scenario' }).closest('li');
        expect(listItem).toHaveClass('failed');
    });

    test('should show its ID if it has a distinct one', () => {
        const props = getMinimalProps();
        props.item.scenario = new AugmentedIdentifierAndNameModel({Id: 'FooBar', IsGeneratedId: false, Name: 'Sample scenario'});
        render(Scenario(props));
        const idElement = screen.getByRole('note', { name: 'Unique identifier' });
        expect(idElement).toBeInTheDocument();
    });

    test('should not show its ID if it is not distinct', () => {
        const props = getMinimalProps();
        props.item.scenario = new AugmentedIdentifierAndNameModel({Id: 'FooBar', IsGeneratedId: true, Name: 'Sample feature'});
        render(Scenario(props));
        const idElement = screen.queryByRole('note', { name: 'Unique identifier' });
        expect(idElement).not.toBeInTheDocument();
    });

    test('should not display a list of performables if it is collapsed', () => {
        const props = getMinimalProps();
        props.item = {...props.item, itemKey: 'abc'};
        render(Scenario(props));
        const list = screen.queryByRole('list', { name: 'List of reportable items' });
        expect(list).not.toBeInTheDocument();
    });

    test('should display a list of performables if it is expanded', () => {
        const props = getMinimalProps();
        render(Scenario(props));
        const list = screen.getByRole('list', { name: 'List of reportable items' });
        expect(list).toBeInTheDocument();
    });

    test('should execute the toggleExpandedByKey function if its heading is clicked', () => {
        const props = getMinimalProps();
        let clicked = false;
        props.context.toggleExpandedByKey = () => clicked = true;
        render(Scenario(props));
        const listItem = screen.getByRole('heading', { level: 4, name: 'Sample scenario' });
        listItem.click();
        expect(clicked).toBe(true);
    });

    test('should show a scenario list item per scenario if it is expanded', () => {
        const props = getMinimalProps();
        props.item.performance = new AugmentedPerformanceReport({
            Reportables: [{Report: 'Report 1'} as ActorCreatedReport, {Report: 'Report 2'} as ActorCreatedReport],
            Started: '',
            Outcome: 'Success',
            NamingHierarchy: []
        });
        render(Scenario(props));
        const listItems = screen.getByRole('list', { name: 'List of reportable items' }).children;
        expect(listItems.length).toBe(2);
    });

});