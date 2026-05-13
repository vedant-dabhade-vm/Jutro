import { MigrationCommonTypes, MigratorApiVersionEnum } from './commonTypes';
export type JSONFileContent = {
    [key: string]: any;
};
export type FileMigrationScriptType<Version extends MigratorApiVersionEnum> = MigrationCommonTypes & {
    description: string;
    file: string;
    action: ((source: string) => string) | ((source: JSONFileContent) => JSONFileContent);
};
