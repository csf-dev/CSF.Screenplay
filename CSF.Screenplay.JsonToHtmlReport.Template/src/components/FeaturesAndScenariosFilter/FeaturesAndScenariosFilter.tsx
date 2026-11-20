export const FeaturesAndScenariosFilter = () => {
    return (
        <aside class="filter" aria-label="Feature and scenario filters">
            <label for="scenarioFilter">Show</label>
            <select>
                <option value="all">All scenarios (XXX)</option>
                <option value="failed">Failed scenarios (XXX)</option>
                <option value="successful">Successful scenarios (XXX)</option>
            </select>
        </aside>
    );
}