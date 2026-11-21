import { ReportableModel, PerformableReport, performableReportKind } from "../../ts/ReportLoader"

export const isPerformableReport : (r : ReportableModel) => r is PerformableReport = (reportable) => {
    return reportable.Kind == performableReportKind;
}