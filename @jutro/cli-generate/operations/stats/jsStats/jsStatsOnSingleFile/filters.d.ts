import { ASTType, ExternalLibFilterFunctionType, FilterFunctionType, IdentifierType } from '@jutro/types-cli';
export declare function getNames(propToCheck: IdentifierType): string | undefined;
declare const setUpFilters: (ast: ASTType, projectPath: string) => {
    jutroJSXFilter: FilterFunctionType;
    jutroAPIFilter: FilterFunctionType;
    jutroPlatformJSXFilter: FilterFunctionType;
    jutroPlatformAPIFilter: FilterFunctionType;
    externalLibAPIFilter: ExternalLibFilterFunctionType;
    externalLibJSXFilter: FilterFunctionType;
};
export { setUpFilters };
