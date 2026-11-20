import { LoadingMaskProps } from "./LoadingMaskProps";
import classes from './LoadingMask.module.scss';
import '../../scss/_utilities.scss';

export const LoadingMask = (props : LoadingMaskProps) => {
    const maskClass = props.visible ? `${classes.mask} visible` : classes.mask;

    return (
        <div className={maskClass}>
            <div className={classes.container}><div className={classes.spinner}></div></div>
        </div>
    );
}