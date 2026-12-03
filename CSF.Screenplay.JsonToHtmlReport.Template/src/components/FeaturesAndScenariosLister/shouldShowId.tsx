import { IdentifierAndNameModel } from "../../ts/ReportLoader";

export const shouldShowId = (idInfo: IdentifierAndNameModel) => {
    return !idInfo.IsGeneratedId && idInfo.Id !== idInfo.Name;
};
