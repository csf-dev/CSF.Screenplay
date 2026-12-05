import { ReportableModel, PerformableReport, performableReportKind } from "../ReportLoader";

export const isPerformable: (m: ReportableModel) => m is PerformableReport = (model) => {
    return model.Kind == performableReportKind;
};
