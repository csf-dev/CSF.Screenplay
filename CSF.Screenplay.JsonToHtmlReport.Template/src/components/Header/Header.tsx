import { HeaderProps } from "./HeaderProps";
import './Header.scss';

export const Header = (props : HeaderProps) => {
    return (
        <header id="mainHeader">
            <h1>Screenplay report</h1>
            <p>
                {
                    props.reportTimestamp
                    ? <>
                        Generated at <span>{new Date(Date.parse(props.reportTimestamp)).toLocaleString()}</span>,
                        using <a href="https://csf-dev.github.io/CSF.Screenplay/">CSF.Screenplay</a>
                    </>
                    : <>Report loading ...</>
                }
            </p>
        </header>
    );
}

