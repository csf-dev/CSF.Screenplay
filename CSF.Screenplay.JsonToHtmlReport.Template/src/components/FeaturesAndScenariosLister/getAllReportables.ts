import { ReportableModel, ScreenplayReport } from "../../ts/AugmentedScreenplayReport";

let cachedReportables : Map<string,ReportableModel> | null = null;

export const getAllReportables : (r : ScreenplayReport) => ReadonlyMap<string,ReportableModel> = (report) => {
    if(cachedReportables) return cachedReportables;

    cachedReportables = new Map<string,ReportableModel>();
    const openList : ReportableModel[] = report.Performances.reduce<ReportableModel[]>((acc, next) => [...acc, ...next.Reportables], []);
    for(let current = openList.shift(); !!current; current = openList.shift()) {
        cachedReportables.set(current.itemKey, current);
        openList.push(...current.Reportables);
    }
    return cachedReportables;
}