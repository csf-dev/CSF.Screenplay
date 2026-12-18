import { ReportableModel } from "../../ts/ReportModels";

export const Exception = (props : ReportableModel) => {
    return (
        <>
            <h4>Error</h4>
            {
                props.hasOwnException
                ? <code class="exception">{props.Exception}</code>
                : <p class="bubblingException">This step failed due to an error in a subordinate step.</p>
            }
        </>
    )
}