import { ReportableModel } from "../../ts/ReportModels";
import './Reportable.scss';
import { FeaturesAndScenariosProps } from "../FeaturesAndScenariosLister";
import { ReportableBadge } from "./Badge";
import { Report } from "./Report";
import { ErrorStatement } from "./Error";
import { ReportablesList } from "../ReportablesList";
import { useRef } from "preact/hooks";
import { useAutoFocus } from "../../effects";

/**
 * Component renders a single Screenplay reportable item
 * 
 * @param props The props for a reportable item
 */
export const Reportable = (props : FeaturesAndScenariosProps<ReportableModel>) => {
    const
        isExpanded = props.context.expandedKeys.has(props.item.itemKey),
        isSelected = props.context.selectedItemKey == props.item.itemKey,
        showReportables = props.item.hasReportables && isExpanded,
        showsDetail = props.item.itemKey === props.context.detailItemKey,
        elementRef = useRef<HTMLLIElement>(null);
    useAutoFocus(elementRef, isSelected);

    return (
        <li class={getReportableClasses(props.item, isExpanded, showsDetail).join(' ')}
            aria-label={props.item.Report}
            role="treeitem"
            aria-selected={showsDetail}
            tabindex={isSelected ? 0 : -1}
            ref={elementRef}
            aria-expanded={isExpanded}>
            <ReportableBadge item={props.item} />
            <Report reportable={props.item} collapsibleContext={props.context} />
            {props.item.HasResult ? <div class="result" role="note" aria-label="The result of the current performable">{props.item.Result}</div> : null}
            {props.item.Exception ? <ErrorStatement item={props.item} /> : null}
            {showReportables ? <ReportablesList item={props.item} context={props.context} featuresAndScenarios={props.featuresAndScenarios} shared={props.shared} /> : null}
        </li>
    );
}

const getReportableClasses = (reportable : ReportableModel, isExpanded : boolean, isSelected : boolean) => {
    const reportableClasses = ['reportable', reportable.Kind];
    if(!reportable.hasReportables) reportableClasses.push('non_collapsible');
    else if(!isExpanded) reportableClasses.push('collapsed');
    if(isSelected) reportableClasses.push('selected');
    return reportableClasses;
}
