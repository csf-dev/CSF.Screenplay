import classes from './LoadingMask.module.scss';

export const LoadingMask = () => {
    return (
        <div className={classes.mask}>
            <div className={classes.container}><div className={classes.spinner}></div></div>
        </div>
    );
}