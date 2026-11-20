import { NavigationItem } from './NavigationItem';
import { NavigationItemType } from './NavigationItemType';
import { ViewMode, FeaturesAndScenarios, Assets, Errors, Performables } from './ViewMode';

const navigationItems : NavigationItemType[] = [
    {viewMode: FeaturesAndScenarios,    label: 'Features & scenarios',  summary: 'A default view listing a hierarchy of Features, Scenarios and their contained Performance items'},
    {viewMode: Assets,                  label: 'Errors',                summary: 'Lists unique errors across the Screenplay; useful to diagnose problems which affect many Scenarios'},
    {viewMode: Errors,                  label: 'Assets',                summary: 'Lists assets in the Screenplay, for quick access'},
    {viewMode: Performables,            label: 'Performables',          summary: 'Lists the distinct Performables used across the Screenplay, for inspection'}
];

export const Navigation = (props : ViewMode) => {
    return (
    <nav>
        <h2>View mode</h2>
        <ul>
            {navigationItems.map(i => NavigationItem({...i, isActive: i.viewMode == props}))}
        </ul>
    </nav>
    );
}
