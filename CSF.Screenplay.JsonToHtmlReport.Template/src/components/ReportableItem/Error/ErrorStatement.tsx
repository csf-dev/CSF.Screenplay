import { ReportableModel } from "../../../ts/ReportModels";
import './ErrorStatement.scss';

export type ErrorProps = {
    item : ReportableModel
};

export const ErrorStatement = (props : ErrorProps) => {
    const
        ownException = props.item.hasOwnException,
        classes = ownException ? 'error' : 'error bubbling';

    return (
        <div role="note" class={classes} aria-label="Error notice">
            {
                ownException
                    ? <>This step failed<i>; the exception and stack trace are available in the details view.</i></>
                    : <>This step failed<i> due to a failure in a subordinate step.</i></>
            }
        </div>
    );
}