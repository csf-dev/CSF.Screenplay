import { expect, test, vi } from 'vitest';
import { ReportLoader } from "./ReportLoader";

test('ReportLoader should load JSON content from the specified script element', () => {
    const scriptElement = { textContent: '{"foo": "bar"}' };

    const reportLoader = new ReportLoader();
    const jsonData = reportLoader.loadJson(scriptElement.textContent);

    expect(jsonData).toEqual({foo: 'bar'});
});

test('ReportLoader should throw an error if the specified script element does not contain valid JSON', () => {
    const scriptElement = { textContent: 'invalid json' };
    const reportLoader = new ReportLoader();
    expect(() => reportLoader.loadJson(scriptElement.textContent)).toThrow('Failed to parse JSON content whilst loading a Screenplay report');
});