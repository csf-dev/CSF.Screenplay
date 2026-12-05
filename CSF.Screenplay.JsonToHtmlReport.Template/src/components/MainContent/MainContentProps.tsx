import { ScreenplayReport, PerformableAsset } from '../../ts/ReportModels';

export type MainContentProps = {
    report: ScreenplayReport;
    showImage: (img: PerformableAsset) => void;
};
