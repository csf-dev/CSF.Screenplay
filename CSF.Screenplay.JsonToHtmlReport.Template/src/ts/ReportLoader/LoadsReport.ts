import type { ScreenplayReport } from '../AugmentedScreenplayReport'

export interface LoadsReport {
    loadJson(jsonContent : string): Promise<ScreenplayReport>;
}
