export const
    allScenarios = 'All',
    onlySuccessfulScenarios = 'OnlySuccessful',
    onlyFailingScenarios = 'OnlyFailing';

export type ScenarioFilterSetting =
    typeof allScenarios
    | typeof onlySuccessfulScenarios
    | typeof onlyFailingScenarios;