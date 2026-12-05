import { FeaturesAndScenariosContext } from "./FeaturesAndScenariosContext";
import { useState } from "preact/hooks";

export const getFeaturesAndScenariosContext : () => FeaturesAndScenariosContext = () => {
    const [selectedReportableKey, setSelectedReportableKey] = useState<string|null>(null);
    const [expandedKeys,setExpandedKeys] = useState(new Set<string>());

    return {
        selectedReportableKey,
        setSelectedReportableKey,
        expandedKeys,
        expandByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            copy.add(k);
            return copy;
        }),
        collapseByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            copy.delete(k);
            return copy;
        }),
        toggleExpandedByKey: k => setExpandedKeys(v => {
            const copy = new Set(v);
            if(copy.has(k)) copy.delete(k);
            else copy.add(k);
            return copy;
        }),
    }
}