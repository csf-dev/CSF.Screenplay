import { describe, expect, test, vi } from 'vitest';
import { handleKeyPress, Key } from './handleKeyPress';
import { FeaturesAndScenariosContext } from './FeaturesAndScenariosContext';
import { Collapsible } from '../../ts/ReportModels';
import { TargetedKeyboardEvent } from 'preact';

describe('The key-press handler for the Features & Scenarios lister', () => {
    const context : FeaturesAndScenariosContext = {
        selectedItemKey: null,
        setSelectedItemKey: (k : string) => context.selectedItemKey = k,
        detailItemKey: null,
        setDetailItemKey: (k : string) => context.detailItemKey = k,
        expandedKeys: new Set<string>(),
        toggleExpandedByKey: (k : string) => {
            if(context.expandedKeys.has(k)) context.expandedKeys.delete(k);
            else context.expandedKeys.add(k);
        }
    } as unknown as FeaturesAndScenariosContext;

    const featuresAndScenarios : Collapsible[] = [
        {itemKey: 'a', children: []},
        {itemKey: 'b', children: [
            {itemKey: 'c', children: [
                {itemKey: 'd', children: []},
                {itemKey: 'e', children: []},
            ]},
            {itemKey: 'f', children: [
                {itemKey: 'g', children: []},
                {itemKey: 'h', children: []},
            ]},
        ]},
        {itemKey: 'i', children: []},
    ];

    const getEvent : (k : string) => TargetedKeyboardEvent<HTMLElement> = key => ({key, preventDefault: vi.fn()} as unknown as TargetedKeyboardEvent<HTMLElement>)

    test('should move to the previous sibling item when the user presses the up-arrow key', () => {
        context.selectedItemKey = 'b';
        handleKeyPress(getEvent(Key.ArrowUp), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('a');
    });

    test('should do nothing when the user presses the up-arrow key but the first sibling is already selected', () => {
        context.selectedItemKey = 'c';
        handleKeyPress(getEvent(Key.ArrowUp), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('c');
    });

    test('should move to the next sibling item when the user presses the down-arrow key', () => {
        context.selectedItemKey = 'b';
        handleKeyPress(getEvent(Key.ArrowDown), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('i');
    });

    test('should do nothing when the user presses the down-arrow key but the last sibling is already selected', () => {
        context.selectedItemKey = 'f';
        handleKeyPress(getEvent(Key.ArrowDown), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('f');
    });

    test('should move to the first root item when the user presses the home key', () => {
        context.selectedItemKey = 'e';
        handleKeyPress(getEvent(Key.Home), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('a');
    });

    test('should move to the last root item when the user presses the end key', () => {
        context.selectedItemKey = 'e';
        handleKeyPress(getEvent(Key.End), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('i');
    });

    test('should do nothing when the user presses the right-arrow key when a leaf is selected', () => {
        context.selectedItemKey = 'd';
        handleKeyPress(getEvent(Key.ArrowRight), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('d');
        expect(context.expandedKeys.values.length).toBe(0);
    });

    test('should expand the item when the user presses the right-arrow key for a container which is collapsed', () => {
        context.selectedItemKey = 'c';
        handleKeyPress(getEvent(Key.ArrowRight), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('c');
        expect(context.expandedKeys).toContain('c');
    });

    test('should move to the first child item when the user presses the right-arrow key for a container which is expanded', () => {
        context.selectedItemKey = 'c';
        context.expandedKeys.add('c');
        handleKeyPress(getEvent(Key.ArrowRight), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('d');
    });

    test('should collapse the item when the user presses the left-arrow key for a container which is expanded', () => {
        context.selectedItemKey = 'c';
        context.expandedKeys.add('c');
        handleKeyPress(getEvent(Key.ArrowLeft), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('c');
        expect(context.expandedKeys).not.toContain('c');
    });

    test('should move to the parent when the user presses the left-arrow key for a container which is collapsed', () => {
        context.selectedItemKey = 'c';
        handleKeyPress(getEvent(Key.ArrowLeft), featuresAndScenarios, context);
        expect(context.selectedItemKey).toBe('b');
    });

    test('should set the current item as selected for the detail pane when the user presses the enter key', () => {
        context.selectedItemKey = 'c';
        handleKeyPress(getEvent(Key.Enter), featuresAndScenarios, context);
        expect(context.detailItemKey).toBe('c');
    });

    test('should set the current item as selected for the detail pane when the user presses the space key', () => {
        context.selectedItemKey = 'c';
        handleKeyPress(getEvent(Key.Space), featuresAndScenarios, context);
        expect(context.detailItemKey).toBe('c');
    });

    test.for([
        [Key.ArrowDown],
        [Key.ArrowUp],
        [Key.ArrowLeft],
        [Key.ArrowRight],
        [Key.Home],
        [Key.End],
        [Key.Enter],
        [Key.Space]
    ])('should prevent the default action if "%s" is pressed', ([k]) => {
        const ev = getEvent(k);
        handleKeyPress(ev, featuresAndScenarios, context);
        expect(ev.preventDefault).toHaveBeenCalled();
    });

    test('should not prevent the default action if an unrecognised key is pressed', () => {
        const ev = getEvent('Z');
        handleKeyPress(ev, featuresAndScenarios, context);
        expect(ev.preventDefault).not.toHaveBeenCalled();
    });
});