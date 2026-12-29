import { HeaderProps } from "./HeaderProps";
import './Header.scss';

export const Header = (props : HeaderProps) => {
    return (
        <header id="mainHeader" aria-labelledby="pageHeading">
            <h1 id="pageHeading">Screenplay report</h1>
            { getReportDate(props.reportTimestamp) }
        </header>
    );
}

const getReportDate = (timestamp : string | undefined) => {
    if(!timestamp) return (<p>Report loading ...</p>);

    const parsedTimestamp = new Date(Date.parse(timestamp));
    return (
        <p aria-label="Generation info">
            Generated at <time datetime={parsedTimestamp.toISOString()}>{parsedTimestamp.toLocaleString()}</time>,
            using <a href="https://csf-dev.github.io/CSF.Screenplay/">CSF.Screenplay</a>
        </p>
    );
}
