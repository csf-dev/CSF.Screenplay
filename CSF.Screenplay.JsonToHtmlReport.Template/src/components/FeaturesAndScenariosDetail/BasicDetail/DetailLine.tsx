export type DetailLineProps = {
    heading : string,
    class : string,
    value : string
}

export const DetailLine = (props: DetailLineProps) => {
    return (
        <tr>
            <th scope="row">{props.heading}</th>
            <td class={props.class}>{props.value}</td>
        </tr>
    );
};
