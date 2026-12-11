import type { ScreenplayReport } from '../ReportModels'

export interface LoadsReport {
    loadJson(jsonContent : string): Promise<ScreenplayReport>;
}
