import {describe,test, expect} from 'vitest';
import {render, screen} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import { ReportableModel } from "../../../ts/ReportModels";
import { BasicDetail } from './BasicDetail';
import { performableReportKind } from '../../../ts/ReportLoader';
import {  } from '../../../ts/ReportModels';

const getMinimalReportable = () => ({Kind: performableReportKind, Report: '', Actor: '', Started: '', itemKey: ''});

describe('The performable basic detail component', () => {
    test('should show the report text', () => {
        const props = new ReportableModel({...getMinimalReportable(), Report: 'Foo bar baz'} as any);
        render(BasicDetail(props));
        const report = screen.getByRole('heading', {level: 4, name: 'Report'}).nextElementSibling;
        expect(report?.textContent).toBe('Foo bar baz');
    });

    test('should show the report kind', () => {
        const props = new ReportableModel({...getMinimalReportable()} as any);
        render(BasicDetail(props));
        const value = screen.getByRole('rowheader', {name: 'Kind'}).nextElementSibling;
        expect(value?.textContent).toBe('Actor executed a performable');
    });

    test('should show the phase if it has one', () => {
        const props = new ReportableModel({...getMinimalReportable(), Phase: 'Given'} as any);
        render(BasicDetail(props));
        const value = screen.getByRole('rowheader', {name: 'Phase'}).nextElementSibling;
        expect(value?.textContent).toBe('Given');
    });

    test('should show the hyphenated .NET type if it has one', () => {
        const props = new ReportableModel({...getMinimalReportable(), Type: 'MyLibrary.FooBarType'} as any);
        render(BasicDetail(props));
        const value = screen.getByRole('rowheader', {name: '.NET type'}).nextElementSibling;
        expect(value?.textContent).toBe('MyLibrary.\u00adFooBarType');
    });

    test('should show the reportable\'s total time if it has it', () => {
        const props = new ReportableModel({...getMinimalReportable(), Started: 400, Ended: 500} as any);
        render(BasicDetail(props));
        const value = screen.getByRole('rowheader', {name: 'Total time'}).nextElementSibling;
        expect(value?.textContent).toBe('0.0100 ms');
    });

    test('should show the reportable\'s own time if it has it', () => {
        const props = new ReportableModel({...getMinimalReportable(), Started: 400, Ended: 500, Reportables: [{...getMinimalReportable(), Started: 425, Ended: 475}]} as any);
        render(BasicDetail(props));
        const value = screen.getByRole('rowheader', {name: 'Own time'}).nextElementSibling;
        expect(value?.textContent).toBe('0.0050 ms');
    });

    test('should not show the phase if it does not have one', () => {
        const props = new ReportableModel({...getMinimalReportable()} as any);
        render(BasicDetail(props));
        const value = screen.queryByRole('rowheader', {name: 'Phase'});
        expect(value).not.toBeInTheDocument();
    });

    test('should not show the hyphenated .NET type if it does not have one', () => {
        const props = new ReportableModel({...getMinimalReportable()} as any);
        render(BasicDetail(props));
        const value = screen.queryByRole('rowheader', {name: '.NET type'});
        expect(value).not.toBeInTheDocument();
    });

    test('should not show the reportable\'s total time if it does not have it', () => {
        const props = new ReportableModel({...getMinimalReportable()} as any);
        render(BasicDetail(props));
        const value = screen.queryByRole('rowheader', {name: 'Total time'});
        expect(value).not.toBeInTheDocument();
    });

    test('should not show the reportable\'s own time if it does not have it', () => {
        const props = new ReportableModel({...getMinimalReportable()} as any);
        render(BasicDetail(props));
        const value = screen.queryByRole('rowheader', {name: 'Own time'});
        expect(value).not.toBeInTheDocument();
    });
});