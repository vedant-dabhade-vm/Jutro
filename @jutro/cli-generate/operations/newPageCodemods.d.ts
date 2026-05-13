import { JsMigrationScriptType, MetadataMigrationScriptType, MigratorApiVersionEnum } from '@jutro/types-cli';
export declare const componentMapCodemod: ({ name, pathToNewComponent, }: {
    name: string;
    pathToNewComponent: string;
}) => JsMigrationScriptType<MigratorApiVersionEnum.V0>[];
export declare const addPageToAppRoutesMetadata: (name: string) => MetadataMigrationScriptType<MigratorApiVersionEnum.V0>[];
