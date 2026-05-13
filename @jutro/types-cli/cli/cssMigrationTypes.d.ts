import { Declaration } from 'postcss';
import { MigrationCommonTypes, MigratorApiVersionEnum } from './commonTypes';
export type CssMigrationAdditionsType = {
    name: string;
    insertBefore?: string;
    insertAfter?: string;
}[];
export type CssMigrationReplacementsType = {
    name: string;
    replaceWith: string;
}[];
export type CssMigrationChangesType = {
    removals?: string[];
    additions?: CssMigrationAdditionsType;
    replacements?: CssMigrationReplacementsType;
};
export type CssMigrationRulesTypes = {
    importChanges?: CssMigrationChangesType;
    propsChanges?: Record<string, CssMigrationChangesType>;
};
export type CssMigrationActionType = Record<string, CssMigrationRulesTypes>;
export type CssMigrationScriptType<Version extends MigratorApiVersionEnum> = MigrationCommonTypes & {
    description: string;
    action: CssMigrationActionType;
};
export type CssParentType = {
    parent: {
        selector: string;
        nodes: Declaration[];
        prop: string;
        remove: () => void;
    };
};
