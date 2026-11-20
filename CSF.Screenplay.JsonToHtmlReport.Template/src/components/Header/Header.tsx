import { HeaderProps } from "./HeaderProps";

export const Header = (props : HeaderProps) => {
    const timestamp = new Date(Date.parse(props.reportTimestamp));
    return (
        <header>
            <h1>Screenplay report</h1>
            <p>
                Generated on
                <span>{timestamp.toLocaleString()}</span>,
                using <a href="https://csf-dev.github.io/CSF.Screenplay/">CSF.Screenplay</a>
            </p>
        </header>
    );
}

