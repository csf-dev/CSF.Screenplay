import {describe, test, expect} from 'vitest';
import { ReportableModel } from '../../../ts/ReportModels';
import { PerformableReport, performableReportKind, actorCreatedReportKind, ReportableModel as RawReportableModel } from '../../../ts/ReportLoader';
import { render } from '@testing-library/preact';
import { ReportableBadge } from './ReportableBadge';
import { screen } from '@testing-library/preact';

describe('The reportable badge component', () => {
    const getMinimalReportable : () => RawReportableModel = () => ({Actor: '', Report: '', Started: '', Kind: actorCreatedReportKind, itemKey: 'abc'});
    const getMinimalProps = () => ({ item: new ReportableModel(getMinimalReportable()) });

    test('should indicate its reportable kind in its title', () => {
        const props = getMinimalProps();
        render(ReportableBadge(props));
        const element = screen.getByRole('img');
        expect(element.title).toBe('Actor created');
    });

    test('should indicate the presence of errors if there is one', () => {
        const props = {item: new ReportableModel({...getMinimalReportable(), Kind: performableReportKind, Exception: 'Oh dear'} as PerformableReport)};
        render(ReportableBadge(props));
        const element = screen.getByRole('img');
        expect(element.title).toBe('Actor executed a performable, failed with an exception');
    });

    test('should indicate the presence of assets if there are any', () => {
        const props = {item: new ReportableModel({...getMinimalReportable(), Kind: performableReportKind, Assets: [{Name: 'An asset', Path: '/foo.bar'}]} as PerformableReport)};
        render(ReportableBadge(props));
        const element = screen.getByRole('img');
        expect(element.title).toBe('Actor executed a performable, produced one or more assets');
    });

    test('should indicate an exception and assets if it has both', () => {
        const props = {item: new ReportableModel({...getMinimalReportable(), Kind: performableReportKind, Assets: [{Name: 'An asset', Path: '/foo.bar'}], Exception: 'Oh dear'} as PerformableReport)};
        render(ReportableBadge(props));
        const element = screen.getByRole('img');
        expect(element.title).toBe('Actor executed a performable, failed with an exception, produced one or more assets');
    });
});