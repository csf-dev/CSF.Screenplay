import { LoadingMask } from "../LoadingMask"; 
import { Litebox } from "../Litebox";
import { useState } from "preact/hooks";

const App = () => {

    const [stillLoading, setStillLoading] = useState(true);

    return (
        <div id="root">
            <LoadingMask visible={stillLoading} />
            <Litebox />
        </div>
    );
}