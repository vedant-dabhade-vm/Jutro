import { MigrationCommonTypes, MigratorApiVersionEnum } from './commonTypes';
type CommonAssetMigrationFields = MigrationCommonTypes & {
    description: string;
    target: string;
};
type RemoveAssetMigrationFields = CommonAssetMigrationFields & {
    action: 'REMOVE';
};
type AddOrMoveAssetMigrationFields = CommonAssetMigrationFields & {
    action: 'ADD' | 'MOVE';
    source: string;
};
export type AssetMigrationScriptType<Version extends MigratorApiVersionEnum> = CommonAssetMigrationFields & (RemoveAssetMigrationFields | AddOrMoveAssetMigrationFields);
export {};
