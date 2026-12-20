import { LoadingSpinner } from "../LoadingSpinner"; 
import { Litebox } from "../Litebox";
import { Header } from "../Header";
import { PerformableAsset } from "../../ts/ReportModels";
import { MainContentArea } from "../MainContent";
import { AppProps } from "./AppProps";
import './App.scss';
import { useState } from "preact/hooks";
import { PageMask } from "../PageMask";

export const App = (props : AppProps) => {
    const [selectedImage, setSelectedImage] = useState<PerformableAsset|null>(null)
    const [darkMode, setDarkMode] = useState<boolean | null>(null);
    const [compressedMode, setCompressedMode] = useState<boolean>(false);
    const [showHiddenPerformables, setShowHiddenPerformables] = useState<boolean>(false);

    const classes = ['appInner'];
    if(darkMode) classes.push('contrastDark');
    else if(darkMode == null) classes.push('contrastInherit')
    else classes.push('contrastLight');
    classes.push(compressedMode ? 'layoutCompressed' : 'layoutRelaxed');

    return (
        <div class={classes.join(' ')}>
            {props.report ? null : <PageMask><LoadingSpinner /></PageMask>}
            {selectedImage ? <PageMask><Litebox selectedImage={selectedImage} close={() => setSelectedImage(null)} /></PageMask> : null}
            <Header reportTimestamp={props.report?.Metadata.Timestamp} />
            {props.report ? <MainContentArea report={props.report}
                                             showImage={img => setSelectedImage(img)}
                                             darkMode={darkMode}
                                             setDarkMode={m => setDarkMode(m)}
                                             compressedMode={compressedMode}
                                             setCompressedMode={m => setCompressedMode(m)}
                                             showHiddenPerformables={showHiddenPerformables}
                                             setShowHiddenPerformables={setShowHiddenPerformables} /> : null}
        </div>
    );
}
