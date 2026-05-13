import { PackageJson } from 'type-fest';
import { MigratorApiVersionEnum } from '@jutro/types-cli';
import type { PackageMigrationActionType } from '@jutro/types-cli';
/**
 * Apply each operation in action to migrate package.json
 *
 * @param {PackageMigrationActionType} action - Migration script action with changes to be applied
 * @param {PackageJson} packageSource - Original package.json that will be migrated
 * @param {Boolean} strictVersion - Controls whether to apply strict versioning during migrations.
 * @returns {PackageJson} - package.json migrated by action
 */
export declare const applyPackageMigrationAction: (action: PackageMigrationActionType<MigratorApiVersionEnum.V0>, packageSource: PackageJson, strictVersion: boolean) => PackageJson;
