import {describe, expect, test} from 'vitest';
import {getFilteredFeatures} from './getFilteredFeatures';
import {allScenarios, onlyFailingScenarios, onlySuccessfulScenarios} from './ScenarioFilterSetting';
import { failedOutcome, successOutcome, completedOutcome } from "../../ts/ReportLoader";
import { ScenarioContainer, ScenarioContainerItem } from '../../ts/ScenarioAggregator';

describe('The feature-filtering function', () => {
    test('should include all features when the setting allows all scenarios', () => {
        const filteredFeatures = getFilteredFeatures(allScenarios, [
            {scenarios: [{performance: {Outcome: failedOutcome}} as ScenarioContainer], itemKey: 'abc'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: successOutcome}} as ScenarioContainer], itemKey: 'def'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: completedOutcome}} as ScenarioContainer], itemKey: 'ghi'} as ScenarioContainerItem,
        ]);
        expect(filteredFeatures.map(x => x.itemKey)).toEqual(['abc', 'def', 'ghi']);
    });

    test('should omit successful features when the setting allows only failures', () => {
        const filteredFeatures = getFilteredFeatures(onlyFailingScenarios, [
            {scenarios: [{performance: {Outcome: failedOutcome}} as ScenarioContainer], itemKey: 'abc'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: successOutcome}} as ScenarioContainer], itemKey: 'def'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: completedOutcome}} as ScenarioContainer], itemKey: 'ghi'} as ScenarioContainerItem,
        ]);
        expect(filteredFeatures.map(x => x.itemKey)).toEqual(['abc']);
    });
    
    test('should omit failing features when the setting allows only successes', () => {
        const filteredFeatures = getFilteredFeatures(onlySuccessfulScenarios, [
            {scenarios: [{performance: {Outcome: failedOutcome}} as ScenarioContainer], itemKey: 'abc'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: successOutcome}} as ScenarioContainer], itemKey: 'def'} as ScenarioContainerItem,
            {scenarios: [{performance: {Outcome: completedOutcome}} as ScenarioContainer], itemKey: 'ghi'} as ScenarioContainerItem,
        ]);
        expect(filteredFeatures.map(x => x.itemKey)).toEqual(['def', 'ghi']);
    });
});