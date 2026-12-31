import {describe,test, expect} from 'vitest';
import {render, screen} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import {Feature} from './Feature';
import { AugmentedIdentifierAndNameModel } from '../../ts/ReportModels/AugmentedIdentifierAndNameModel';
import { FeatureContainer, ScenarioContainerItem } from '../../ts/ScenarioAggregator';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { AugmentedPerformanceReport } from '../../ts/ReportModels/AugmentedPerformanceReport';

describe('The feature component', () => {
    const getMinimalProps : () => FeaturesAndScenariosProps<ScenarioContainerItem> = () => ({
        item: {feature: new AugmentedIdentifierAndNameModel({Id: '', IsGeneratedId: false, Name: 'Sample feature'}), itemKey: 'xyz', scenarios: [], children: []},
        context: {selectedItemKey: '', setSelectedItemKey: () => {}, expandedKeys: new Set<string>(['xyz']), expandByKey: k => {}, collapseByKey: k => {}, toggleExpandedByKey: k => {}},
        shared: {viewMode: 'Features and scenarios', showLitebox: i => {}, setViewMode: v => {}, detailsPaneExpanded: false, setDetailsPaneExpanded: e => {}, report: null!},
        featuresAndScenarios: null!
    });

    test('should have class \'feature collapsed\' if it is collapsed', () => {
        const props = getMinimalProps();
        props.item = {...props.item, itemKey: 'abc'};
        render(<Feature {...props} />);
        const listItem = screen.getByRole('heading', { level: 3, name: 'Sample feature' }).closest('li');
        expect(listItem).toHaveClass('feature', 'collapsed');
    });

    test('should not have class \'collapsed\' if it is expanded', () => {
        const props = getMinimalProps();
        render(<Feature {...props} />);
        const listItem = screen.getByRole('heading', { level: 3, name: 'Sample feature' }).closest('li');
        expect(listItem).not.toHaveClass('collapsed');
    });

    test('should show its ID if it has a distinct one', () => {
        const props = getMinimalProps();
        (props.item as FeatureContainer).feature = new AugmentedIdentifierAndNameModel({Id: 'FooBar', IsGeneratedId: false, Name: 'Sample feature'});
        render(<Feature {...props} />);
        const idElement = screen.getByRole('note', { name: 'Unique identifier' });
        expect(idElement).toBeInTheDocument();
    });

    test('should not show its ID if it is not distinct', () => {
        const props = getMinimalProps();
        (props.item as FeatureContainer).feature = new AugmentedIdentifierAndNameModel({Id: 'FooBar', IsGeneratedId: true, Name: 'Sample feature'});
        render(<Feature {...props} />);
        const idElement = screen.queryByRole('note', { name: 'Unique identifier' });
        expect(idElement).not.toBeInTheDocument();
    });

    test('should not display a list of scenarios if it is collapsed', () => {
        const props = getMinimalProps();
        props.item = {...props.item, itemKey: 'abc'};
        render(<Feature {...props} />);
        const list = screen.queryByRole('group', { name: 'List of scenarios' });
        expect(list).not.toBeInTheDocument();
    });

    test('should display a list of scenarios if it is expanded', () => {
        const props = getMinimalProps();
        render(<Feature {...props} />);
        const list = screen.getByRole('group', { name: 'List of scenarios' });
        expect(list).toBeInTheDocument();
    });

    test('should execute the toggleExpandedByKey function if its heading is clicked', () => {
        const props = getMinimalProps();
        let clicked = false;
        props.context.toggleExpandedByKey = () => clicked = true;
        render(<Feature {...props} />);
        const listItem = screen.getByRole('button', { name: 'Sample feature' });
        listItem.click();
        expect(clicked).toBe(true);
    });

    test('should show a scenario list item per scenario if it is expanded', () => {
        const props = getMinimalProps();
        props.item.scenarios = [
            {
                itemKey: 'def',
                scenario: new AugmentedIdentifierAndNameModel({Id: '', IsGeneratedId: false, Name: 'Sample scenario 1'}),
                performance: new AugmentedPerformanceReport({Reportables: [], Started: '', Outcome: 'Success', NamingHierarchy: []}),
                children: []
            },
            {
                itemKey: 'ghi',
                scenario: new AugmentedIdentifierAndNameModel({Id: '', IsGeneratedId: false, Name: 'Sample scenario 2'}),
                performance: new AugmentedPerformanceReport({Reportables: [], Started: '', Outcome: 'Success', NamingHierarchy: []}),
                children: []
            },
        ];
        render(<Feature {...props} />);
        const listItems = screen.getByRole('group', { name: 'List of scenarios' }).children;
        expect(listItems).toHaveLength(2);
    });
});