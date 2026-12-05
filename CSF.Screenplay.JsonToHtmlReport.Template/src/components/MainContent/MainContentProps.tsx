import { ScreenplayReport, PerformableAsset } from '../../ts/AugmentedScreenplayReport';

export type MainContentProps = {
    report: ScreenplayReport;
    showImage: (img: PerformableAsset) => void;
};
