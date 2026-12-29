import { describe, expect, test } from 'vitest';
import {render, screen, waitFor} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import { GlobalDetails } from './GlobalDetails';
import { SharedContentState } from '../../MainContent';

describe('The global details panel section', () => {
    describe('has a colour scheme chooser which', () => {
        test.for([['system', null], ['light', false], ['dark', true]])('should show the scheme %s as selected when dark mode is %s', async ([scheme, darkMode]) => {
            render(GlobalDetails({shared: { darkMode: darkMode as boolean, compressedMode: false } as SharedContentState, value: null}));
            screen.getByRole('button', {name: 'Global'}).click();
            let element : HTMLSelectElement | null = null;
            await waitFor(() => {
                element = screen.getByRole('combobox', {name: 'Colour scheme'}) as HTMLSelectElement;
            });
            expect(element!.value).toBe(scheme);
        })

        test.for([[null, 'system'], [false, 'light'], [true, 'dark']])('should set dark mode to %s when the %s theme is chosen', async ([expected, scheme]) => {
            let darkMode : boolean | null = null;
            const props = {
                shared: {
                    darkMode: null,
                    compressedMode: false,
                    setDarkMode: m => { darkMode = m },
                } as SharedContentState,
                value: null
            };
            render(GlobalDetails(props));
            screen.getByRole('button', {name: 'Global'}).click();
            let element : HTMLSelectElement | null = null;
            await waitFor(() => {
                element = screen.getByRole('combobox', {name: 'Colour scheme'}) as HTMLSelectElement;
            });
            element!.value = scheme as string;
            element!.dispatchEvent(new Event('change'));
            expect(darkMode).toBe(expected);
        })
    })

    describe('has a layout chooser which', () => {
        test.for([['compact', true], ['relaxed', false]])('should show the layout %s as selected when compressed mode is %s', async ([scheme, compactMode]) => {
            render(GlobalDetails({shared: { darkMode: false, compressedMode: compactMode as boolean } as SharedContentState, value: null}));
            screen.getByRole('button', {name: 'Global'}).click();
            let element : HTMLSelectElement | null = null;
            await waitFor(() => {
                element = screen.getByRole('combobox', {name: 'Layout'}) as HTMLSelectElement;
            });
            expect(element!.value).toBe(scheme);
        })

        test.for([[false, 'relaxed'], [true, 'compact']])('should set compact mode %s when the %s layout is chosen', async ([expected, scheme]) => {
            let compactLayout : boolean = false;
            const props = {
                shared: {
                    darkMode: null,
                    compressedMode: false,
                    setCompressedMode: m => { compactLayout = m },
                } as SharedContentState,
                value: null
            };
            render(GlobalDetails(props));
            screen.getByRole('button', {name: 'Global'}).click();
            let element : HTMLSelectElement | null = null;
            await waitFor(() => {
                element = screen.getByRole('combobox', {name: 'Layout'}) as HTMLSelectElement;
            });
            element!.value = scheme as string;
            element!.dispatchEvent(new Event('change'));
            expect(compactLayout).toBe(expected);
        })
    })
})