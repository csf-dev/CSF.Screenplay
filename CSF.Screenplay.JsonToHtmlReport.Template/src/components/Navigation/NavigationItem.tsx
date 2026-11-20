import { NavigationItemType } from "./NavigationItemType";

export const NavigationItem = (props : NavigationItemType) => {
    const className = props.isActive ? 'active' : '';
    return (<li className={className} title={props.summary}>{props.label}</li>);
}