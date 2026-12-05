import { Component, MouseEventHandler } from "preact";
import { PerformableAsset } from "../../ts/AugmentedScreenplayReport";
import { SharedContentState } from "../MainContent";

export class Asset extends Component<AssetProps> {
    render() {
        const className = `asset ${this.props.item.isImageType ? 'image' : 'file'}`;
        const clickAction : MouseEventHandler<HTMLAnchorElement> | undefined = this.props.item.isImageType
            ? (ev) => { this.props.shared.showLitebox(this.props.item); ev.preventDefault(); }
            : undefined;
        return (
            <li class={className}>
                <a href={this.props.item.getUrl()} onClick={clickAction}
                   download={this.props.item.Name}>{this.props.item.Summary}</a>
            </li>
        );
    }

    componentDidUpdate(prevProps : Readonly<AssetProps>) {
        if(prevProps.item === this.props.item) return;
        prevProps.item.revokeUrl();
    }

    componentWillUnmount(): void {
        this.props.item.revokeUrl();
    }

    constructor(props : AssetProps) {
        super(props);
    }
}

export type AssetProps = {
    item: PerformableAsset,
    shared: SharedContentState,
}
