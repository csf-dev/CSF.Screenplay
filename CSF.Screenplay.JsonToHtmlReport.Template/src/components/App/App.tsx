import { LoadingMask } from "../LoadingMask"; 
import { Litebox } from "../Litebox";
import { useState } from "preact/hooks";
import { Header } from "../Header";
import { Navigation, FeaturesAndScenarios } from "../Navigation";
import { getImageProvider } from "../../ts/Assets";
import { MainContentArea } from "../MainContent";

export const App = () => {
    const [stillLoading, setStillLoading] = useState(true);
    const imageProvider = getImageProvider();

    return (
        <div>
            <LoadingMask visible={stillLoading} />
            {Litebox(imageProvider)}
            <Header />
            {Navigation(FeaturesAndScenarios)}
            <MainContentArea />
        </div>
    );
}
