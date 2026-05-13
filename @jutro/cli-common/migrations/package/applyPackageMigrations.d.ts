import { MigrationBundleType, MigratorApiVersionEnum, PackageMigrationScriptType } from '@jutro/types-cli';
/**
 * Given an array of package migrations scripts, apply migrations to package.json and save file
 *
 * @param {Boolean} strictVersion - Controls whether to apply strict versioning during migrations.
 * @returns {function(packageMigrationScripts: PackageMigrationScriptType[], packagePath: string, migratorApiVersion?: MigratorApiVersionEnum): void} - Function that will apply provided migrations to package.json
 */
export declare const applyPackageMigrations: (strictVersion: boolean) => (packageMigrationScripts: PackageMigrationScriptType<MigratorApiVersionEnum>[], packagePath?: string, migratorApiVersion?: MigratorApiVersionEnum) => void;
export declare const applyPackageMigration: (strictVersion: boolean) => (migrationsBundles: MigrationBundleType<MigratorApiVersionEnum>, fromVersion: string | null, packagePath?: string) => void;
