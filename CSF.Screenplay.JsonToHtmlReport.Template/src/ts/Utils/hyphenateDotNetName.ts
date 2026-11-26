const dotnetNamespaceQualifiedNameMatcher = /^\w+(?:\.\w+)+$/i;
const noName = 'No name';

export const hyphenateDotNetName : (n : string | null) => string = (name) => {
    if(!name) return noName;
    if(!looksLikeDotnetNamespaceQualifiedName(name)) return name;
    const nameParts = name.split('.');
    return nameParts.reduce((acc, next, idx) => idx == 0 ? acc + next : acc + '.\u00ad' + next, '');
}

const looksLikeDotnetNamespaceQualifiedName = (name : string) => dotnetNamespaceQualifiedNameMatcher.test(name);
