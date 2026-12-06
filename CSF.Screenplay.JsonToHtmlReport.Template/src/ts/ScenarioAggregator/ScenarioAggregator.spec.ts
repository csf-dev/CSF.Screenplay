import { expect, test } from 'vitest';
import { ScenarioAggregator } from './ScenarioAggregator';
import { IdentifierAndNameModel, ScreenplayReport } from '../ReportModels';
import { PerformanceReport as RawPerformanceReport } from '../ReportLoader';

test('getScenariosByFeature should return an object which aggregates two scenarios into a single feature', () => {
    const performances : RawPerformanceReport[] = [
        { NamingHierarchy: [{ Id: "feature-1", Name: "Feature 1", IsGeneratedId: false }, { Id: "scenario-1", Name: "Scenario 1", IsGeneratedId: false }], Outcome: 'Success', Reportables: [], Started: '' },
        { NamingHierarchy: [{ Id: "feature-1", Name: "Feature 1", IsGeneratedId: false }, { Id: "scenario-2", Name: "Scenario 2", IsGeneratedId: false }], Outcome: 'Success', Reportables: [], Started: '' }
    ];
    const sut = new ScenarioAggregator();
    const result = sut.getScenariosByFeature(new ScreenplayReport({Metadata: {ReportVersion: '1', Timestamp: 'Now'}, Performances: performances}));
    expect(result.features['feature-1'].feature).toBeInstanceOf(IdentifierAndNameModel);
    expect(result).toMatchObject({
        features: {
            "feature-1": {
                feature: {
                    Id: "feature-1",
                    Name: "Feature 1",
                    IsGeneratedId: false
                },
                scenarios: [
                    {
                        scenario: {
                            Id: "scenario-1",
                            Name: "Scenario 1",
                            IsGeneratedId: false
                        },
                        performance: performances[0]
                    },
                    {
                        scenario: {
                            Id: "scenario-2",
                            Name: "Scenario 2",
                            IsGeneratedId: false
                        },
                        performance: performances[1]
                    }
                ]
            }
        },
        noFeatureScenarios: { scenarios: [] }
    });
});

test('getScenariosByFeature should return an object which correctly aggregates scenarios which belong to different features', () => {
    const performances : RawPerformanceReport[] = [
        { NamingHierarchy: [{ Id: "feature-1", Name: "Feature 1", IsGeneratedId: false }, { Id: "scenario-1", Name: "Scenario 1", IsGeneratedId: false }], Outcome: 'Success', Reportables: [], Started: '' },
        { NamingHierarchy: [{ Id: "feature-2", Name: "Feature 2", IsGeneratedId: false }, { Id: "scenario-2", Name: "Scenario 2", IsGeneratedId: false }], Outcome: 'Success', Reportables: [], Started: ''  }
    ];
    const sut = new ScenarioAggregator();
    const result = sut.getScenariosByFeature(new ScreenplayReport({Metadata: {ReportVersion: '1', Timestamp: 'Now'}, Performances: performances}));
    expect(result).toMatchObject({
        features: {
            "feature-1": {
                feature: {
                    Id: "feature-1",
                    Name: "Feature 1",
                    IsGeneratedId: false
                },
                scenarios: [
                    {
                        scenario: {
                            Id: "scenario-1",
                            Name: "Scenario 1",
                            IsGeneratedId: false
                        },
                        performance: performances[0]
                    }
                ]
            },
            "feature-2": {
                feature: {
                    Id: "feature-2",
                    Name: "Feature 2",
                    IsGeneratedId: false
                },
                scenarios: [
                    {
                        scenario: {
                            Id: "scenario-2",
                            Name: "Scenario 2",
                            IsGeneratedId: false
                        },
                        performance: performances[1]
                    }
                ]
            }
        },
        noFeatureScenarios: { scenarios: [] }
    });
});

test('getScenariosByFeature should place a no-feature scenario into the no-feature container', () => {
    const performances : RawPerformanceReport[] = [
        { NamingHierarchy: [{ Id: "scenario-1", Name: "Scenario 1", IsGeneratedId: false }], Outcome: 'Success', Reportables: [], Started: '' },
    ];
    const sut = new ScenarioAggregator();
    const result = sut.getScenariosByFeature(new ScreenplayReport({Metadata: {ReportVersion: '1', Timestamp: 'Now'}, Performances: performances}));
    expect(result).toMatchObject({
        features: {},
        noFeatureScenarios: {
            scenarios: [
                {
                    scenario: {
                        Id: "scenario-1",
                        Name: "Scenario 1",
                        IsGeneratedId: false
                    },
                    performance: performances[0]
                }
            ]
        }
    });
});

test('getScenariosByFeature should invent a name and Id for a scenario with no name', () => {
    const performances : RawPerformanceReport[] = [
        { NamingHierarchy: [], Outcome: 'Success', Reportables: [], Started: '' },
    ];
    const sut = new ScenarioAggregator();
    const result = sut.getScenariosByFeature(new ScreenplayReport({Metadata: {ReportVersion: '1', Timestamp: 'Now'}, Performances: performances}));
    expect(result).toMatchObject({
        features: {},
        noFeatureScenarios: {
            scenarios: [
                {
                    scenario: {
                        Id: expect.any(String),
                        Name: "No Scenario",
                        IsGeneratedId: true
                    },
                    performance: performances[0]
                }
            ]
        }
    });
});

test('getScenariosByFeature should choose the correct feature and scenario from the naming hierarchy when using NUnit', () => {
    // The naming hierarchy below was taken from an actual test run using NUnit3 and Screenplay
    const performances : RawPerformanceReport[] = [
        {
            NamingHierarchy: [
                { Id: "CSF.Screenplay.Selenium.TestWebappSetupAndTeardown", Name: null, IsGeneratedId: false },
                { Id: "CSF.Screenplay.Selenium.Actions.ClearCookiesTests", Name: null, IsGeneratedId: false },
                { Id: "CSF.Screenplay.Selenium.Actions.ClearCookiesTests.ClearCookiesShouldClearCookies", Name: null, IsGeneratedId: false }
            ],
            Outcome: 'Success',
            Reportables: [],
            Started: '',
        }
    ];
    const sut = new ScenarioAggregator();
    const result = sut.getScenariosByFeature(new ScreenplayReport({Metadata: {ReportVersion: '1', Timestamp: 'Now'}, Performances: performances}));
    expect(result).toMatchObject({
        features: {
            "CSF.Screenplay.Selenium.Actions.ClearCookiesTests": {
                feature: {
                    Id: "CSF.Screenplay.Selenium.Actions.ClearCookiesTests",
                    Name: null,
                    IsGeneratedId: false
                },
                scenarios: [
                    {
                        scenario: {
                            Id: "CSF.Screenplay.Selenium.Actions.ClearCookiesTests.ClearCookiesShouldClearCookies",
                            Name: null,
                            IsGeneratedId: false
                        },
                        performance: performances[0]
                    }
                ]
            }
        },
        noFeatureScenarios: { scenarios: [] }
    });
});
    
