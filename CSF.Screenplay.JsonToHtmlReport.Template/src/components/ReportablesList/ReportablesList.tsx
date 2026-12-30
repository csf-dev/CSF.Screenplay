import { HasReportables } from "../../ts/ReportModels";
import { AugmentedReportableModel } from "../../ts/ReportModels/AugmentedReportableModel";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import './ReportablesList.scss';

/**
 * Component renders an ordered list of reportable items, in the order in which they occurred.
 * 
 * _Note that the setting of `role="list"` on the `<ol>` list of scenarios is intentional._
 * Safari (WebKit) drops the `role="list"` semantics when a `<ul>` or `<ol>` is styled using
 * `list-style-type: none`, as it is here.  Explicitly adding the role back, restores that
 * behaviour in Safari and is harmless to other browsers.
 * 
 * @param props The props for a scenario-container
 */
export const ReportablesList = (props : FeaturesAndScenariosProps<HasReportables>) => {
    return (
        <ol class="reportableList"
            role="group"
            aria-label="List of reportable items">{props.item.Reportables.filter(getFilterPredicate(props)).map(x =>
            (
                <Reportable context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
            ))}
        </ol>
    );
}

const getFilterPredicate : (p : FeaturesAndScenariosProps<HasReportables>) => (i : AugmentedReportableModel) => boolean = (props) => {
    return item => props.shared.showHiddenPerformables || !item.Hidden;
}