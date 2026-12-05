import { LoadingSpinner } from "../LoadingSpinner"; 
import { Litebox } from "../Litebox";
import { Header } from "../Header";
import { PerformableAsset } from "../../ts/AugmentedScreenplayReport";
import { MainContentArea } from "../MainContent";
import { AppProps } from "./AppProps";
import './App.scss';
import { useState } from "preact/hooks";
import { PageMask } from "../PageMask";

export const App = (props : AppProps) => {
    const [selectedImage, setSelectedImage] = useState<PerformableAsset|null>(null)

    return (
        <>
            {props.report ? null : <PageMask><LoadingSpinner /></PageMask>}
            {selectedImage ? <PageMask><Litebox selectedImage={selectedImage} close={() => setSelectedImage(null)} /></PageMask> : null}
            <Header reportTimestamp={props.report?.Metadata.Timestamp} />
            {props.report ? <MainContentArea report={props.report} showImage={img => setSelectedImage(img)} /> : null}
        </>
    );
}
