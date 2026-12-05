import { ReportableModel } from "../../ts/AugmentedScreenplayReport";

export const BasicDetail = (props : ReportableModel) => {
    return (
        <>
            <h4>Name</h4>
            <p>{props.Report}</p>
            <h4>Properties</h4>
            <table>
                <colgroup>
                    <col class="property" />
                    <col class="value" />
                </colgroup>
                <tbody>
                    <tr>
                        <th>Kind</th>
                        <td class="kind">{props.humanReadableKind}</td>
                    </tr>
                    {
                        props.hasPhase
                            ? (
                                <tr>
                                    <th>Phase</th>
                                    <td class="phase">{props.Phase}</td>
                                </tr>
                            )
                            : null
                    }
                    {
                        !!props.Type
                            ? (
                                <tr>
                                    <th>.NET type</th>
                                    <td class="dotnetType">{props.hyphenatedType}</td>
                                </tr>
                            )
                            : null
                    }
                </tbody>
            </table>
        </>
    );
}