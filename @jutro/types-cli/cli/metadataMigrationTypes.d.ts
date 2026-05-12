import { MigrationCommonTypes, MigratorApiVersionEnum } from './commonTypes';
import { XOR } from '.';
export type MetadataType = Record<string, unknown>;
export type MetadataMigrationActionType = (source: MetadataType, createFilter: CreateFilterFunctionType) => MetadataType | null;
export type MetadataMigrationScriptType<Version extends MigratorApiVersionEnum> = MigrationCommonTypes & {
    description: string;
    action: MetadataMigrationActionType;
};
export type CreateFilterType = XOR<{
    type: string;
    component: string;
}, {
    type: string;
    datatype: string;
}>;
export type CreateFilterFunctionType = ({ type, component, datatype }: CreateFilterType, additionalFilterFn?: (metadata: MetadataType) => boolean) => (metadata: MetadataType) => boolean;
export type UiMetadataMigrationType = {
    reducer: (state: Record<string, unknown>, action: {
        type: string;
    }) => Record<string, unknown>;
    migration: {
        filter: (metadata: MetadataType) => boolean;
        actions: {
            type: string;
        }[];
    }[];
};
