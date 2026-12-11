import {describe, test, expect} from 'vitest';
import { ReportableModel } from '../../../ts/ReportModels';
import { performableReportKind, ReportableModel as RawReportableModel } from '../../../ts/ReportLoader';
import { render } from '@testing-library/preact';
import { ErrorStatement } from './ErrorStatement';
import { screen } from '@testing-library/preact';

describe('The error statement component', () => {
    const getMinimalReportable : () => RawReportableModel = () => ({Actor: '', Report: '', Started: '', Kind: performableReportKind, itemKey: 'abc', Exception: 'Oh dear', ExceptionIsBubbling: false} as unknown as RawReportableModel);
    const getMinimalProps = (item: RawReportableModel) => ({ item: new ReportableModel(item) });

    test('should show a bubbling error if the reportable does not have its own', () => {
        const props = getMinimalProps({...getMinimalReportable(), ExceptionIsBubbling: true} as RawReportableModel);
        render(ErrorStatement(props));
        const element = screen.getByRole('note');
        expect(element.textContent).toBe('This step failed due to a failure in a subordinate step.');
    });

    test('should show a first-class error if the reportable has its own', () => {
        const props = getMinimalProps({...getMinimalReportable(), ExceptionIsBubbling: false} as RawReportableModel);
        render(ErrorStatement(props));
        const element = screen.getByRole('note');
        expect(element.textContent).toBe('This step failed; the exception and stack trace are available in the details view.');
    });
})