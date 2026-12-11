import { IdentifierAndNameModel } from "../ReportLoader";
import { hyphenateDotNetName } from "./hyphenateDotNetName";
import { v4 as uuid } from 'uuid';


export class AugmentedIdentifierAndNameModel {
    readonly #identifierAndName: IdentifierAndNameModel;

    get Id() { return this.#identifierAndName.Id; }
    get Name() { return this.#identifierAndName.Name; }
    get IsGeneratedId() { return this.#identifierAndName.IsGeneratedId; }
    get hasDistinctId() { return !this.IsGeneratedId && this.Id !== this.Name; }
    getHyphenatedName() { return hyphenateDotNetName(this.Name) || 'No name'; }
    getHyphenatedId() { return hyphenateDotNetName(this.Id); }

    constructor(idAndName: IdentifierAndNameModel) {
        this.#identifierAndName = idAndName;
    }

    static create(name : string, doNotGenerateId : boolean = false) : AugmentedIdentifierAndNameModel {
        return new AugmentedIdentifierAndNameModel({Id: doNotGenerateId ? null : uuid(), Name: name, IsGeneratedId: true});
    }
}
