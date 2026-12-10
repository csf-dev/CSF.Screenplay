import { HasReportables } from "../../ts/ReportModels";
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { Reportable } from "../ReportableItem";
import './ReportablesList.scss';

export const ReportablesList = (props : FeaturesAndScenariosProps<HasReportables>) => {
    return (
        <ol class="reportableList" role="list" aria-label="List of reportable items">{props.item.Reportables.map(x =>
            (
                <Reportable context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} item={x} key={x.itemKey} />
            ))}
        </ol>
    );
}
