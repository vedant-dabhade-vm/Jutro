import { PackageJson } from 'type-fest';
import { MigrationCommonTypes, MigratorApiVersionEnum } from './commonTypes';
type IncludeOperationType = Record<string, Record<string, string>>;
type RemoveOperationType = Record<string, string[]>;
export type RenameOperationType = Record<string, Record<string, Record<string, string>>>;
type UpdateOperationType = Record<string, Record<string, string>>;
interface RemoveRecursiveObject {
    [key: string]: string[] | RemoveRecursiveObject;
}
export type RemoveNestedOperationType = string[] | RemoveRecursiveObject;
interface CommonRecursiveObject {
    [key: string]: string | CommonRecursiveObject;
}
export type CommonOperationType = CommonRecursiveObject;
export type PackageOperationTypes<Version extends MigratorApiVersionEnum> = Version extends MigratorApiVersionEnum.V0 ? IncludeOperationType | RemoveOperationType | RenameOperationType | UpdateOperationType : Version extends MigratorApiVersionEnum.V1 ? CommonOperationType | RemoveNestedOperationType : never;
export type PackageMigrationActionType<Version extends MigratorApiVersionEnum> = {
    include?: Version extends MigratorApiVersionEnum.V0 ? IncludeOperationType : CommonOperationType;
    remove?: Version extends MigratorApiVersionEnum.V0 ? RemoveOperationType : RemoveNestedOperationType;
    rename?: Version extends MigratorApiVersionEnum.V0 ? RenameOperationType : CommonOperationType;
    update?: Version extends MigratorApiVersionEnum.V0 ? UpdateOperationType : CommonOperationType;
};
export type PackageOperatorType = {
    (packageBeingMigrated: Record<string, unknown>, propertyToApplyChange: string, affectedItems: Record<string, string> | string[] | Record<string, Record<string, string>>): Record<string, unknown>;
    (packageBeingMigrated: PackageJson, affectedItems: PackageOperationTypes<MigratorApiVersionEnum.V1> | string[]): PackageJson;
};
export type PackageMigrationScriptType<Version extends MigratorApiVersionEnum> = MigrationCommonTypes & {
    description: string;
    action: PackageMigrationActionType<Version>;
};
export {};
