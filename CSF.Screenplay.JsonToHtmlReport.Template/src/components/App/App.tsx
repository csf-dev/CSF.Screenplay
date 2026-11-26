import { LoadingMask } from "../LoadingMask"; 
import { Litebox } from "../Litebox";
import { Header } from "../Header";
import { Navigation, FeaturesAndScenarios } from "../Navigation";
import { getImageProvider } from "../../ts/Assets";
import { MainContentArea } from "../MainContent";
import { AppProps } from "./AppProps";
import './App.scss';

export const App = (props : AppProps) => {
    const
        stillLoading = !props.report,
        imageProvider = getImageProvider(),
        mask = stillLoading ? (<LoadingMask />) : null;

    return (
        <>
            {mask}
            {Litebox(imageProvider)}
            <Header reportTimestamp={props.report?.Metadata.Timestamp} />
            {/* {Navigation(FeaturesAndScenarios)} */}
            <MainContentArea {...props} />
        </>
    );
}
