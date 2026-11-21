import { HeaderProps } from "./HeaderProps";
import classes from './Header.module.scss';

export const Header = (props : HeaderProps) => {
    const timestamp = props.reportTimestamp
        ? new Date(Date.parse(props.reportTimestamp)).toLocaleString()
        : 'Loading ...';
    return (
        <header className={classes.mainHeader}>
            <h1>Screenplay report</h1>
            <p>
                Generated on <span>{timestamp}</span>, using <a href="https://csf-dev.github.io/CSF.Screenplay/">CSF.Screenplay</a>
            </p>
        </header>
    );
}

