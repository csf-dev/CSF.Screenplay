import { ScreenplayReport, PerformableAsset } from '../../ts/ReportModels';

export type MainContentProps = {
    report: ScreenplayReport;
    showImage: (img: PerformableAsset) => void;
    darkMode: boolean | null;
    setDarkMode: (m : boolean | null) => void;
    compressedMode: boolean;
    setCompressedMode: (m : boolean) => void;
    showHiddenPerformables: boolean;
    setShowHiddenPerformables: (m : boolean) => void;
};
