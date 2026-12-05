import { ReportableModel } from "../../ts/AugmentedScreenplayReport";
import { SharedContentState } from "../MainContent";
import { Asset } from "./Asset";

export const AssetsList = (props : AssetsListProps) => {
    return (
        <>
            <h4>Assets</h4>
            <ul class="assets">{props.reportable.Assets.map(x => <Asset item={x} shared={props.shared} key={x.itemKey} />)}</ul>
        </>
    )
}

export type AssetsListProps = {
    reportable : ReportableModel,
    shared : SharedContentState,
}