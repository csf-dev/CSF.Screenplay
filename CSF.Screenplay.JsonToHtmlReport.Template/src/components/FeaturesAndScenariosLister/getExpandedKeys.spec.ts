import { describe, expect, test } from 'vitest';
import { getExpandedKeys } from './getExpandedKeys';
import { ScenarioContainer } from '../../ts/ScenarioAggregator';
import { ReportableModel } from '../../ts/ReportModels';

describe('The get expanded keys function', () => {
    test('should return the keys for features only when the level is one', () => {
        const keys = getExpandedKeys(1, [
            {itemKey: 'abc', scenarios: [{itemKey: '123'} as ScenarioContainer, {itemKey: '456'} as ScenarioContainer]},
            {itemKey: 'def', scenarios: [{itemKey: '789'} as ScenarioContainer, {itemKey: '000'} as ScenarioContainer]},
        ]);
        expect([...keys]).toEqual(['abc', 'def']);
    });

    test('should return the keys for features and scenarios when the level is two', () => {
        const keys = getExpandedKeys(2, [
            {itemKey: 'abc', scenarios: [
                {itemKey: '123', performance: {Reportables: [{itemKey: 'xxx'} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
                {itemKey: '456', performance: {Reportables: [{itemKey: 'yyy'} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
            ]},
            {itemKey: 'def', scenarios: [
                {itemKey: '789', performance: {Reportables: [{itemKey: 'zzz'} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
                {itemKey: '000', performance: {Reportables: [{itemKey: 'xyz'} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
            ]},
        ]);
        expect([...keys]).toEqual(['abc', 'def', '123', '456', '789', '000']);
    });

    test('should return the keys for features, scenarios and top-level reportables when the level is three', () => {
        const keys = getExpandedKeys(3, [
            {itemKey: 'abc', scenarios: [
                {itemKey: '123', performance: {Reportables: [{itemKey: 'xxx', Reportables: [{itemKey: '***'}]} as unknown as ReportableModel, {itemKey: 'yyy', Reportables: [{itemKey: '___'}]} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
                {itemKey: '456', performance: {Reportables: []}} as unknown as ScenarioContainer,
            ]},
            {itemKey: 'def', scenarios: [
                {itemKey: '789', performance: {Reportables: [{itemKey: 'zzz', Reportables: [{itemKey: '---'}]} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
                {itemKey: '000', performance: {Reportables: [{itemKey: 'xyz', Reportables: [{itemKey: '+++'}]} as unknown as ReportableModel]}} as unknown as ScenarioContainer,
            ]},
        ]);
        expect([...keys]).toEqual(['abc', 'def', '123', '456', '789', '000', 'xxx', 'yyy', 'zzz', 'xyz']);
    });
});