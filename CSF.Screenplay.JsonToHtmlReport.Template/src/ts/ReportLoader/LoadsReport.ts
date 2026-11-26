import type { ScreenplayReport } from "./ScreenplayReport";

export interface LoadsReport {
    loadJson(jsonContent : string): Promise<ScreenplayReport>;
}
