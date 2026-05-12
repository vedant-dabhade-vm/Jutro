import { AssetMigrationScriptType } from './assetMigrationTypes';
import { CssMigrationScriptType } from './cssMigrationTypes';
import { FileMigrationScriptType } from './fileMigrationTypes';
import { JsMigrationScriptType } from './jsMigrationTypes';
import { MetadataMigrationScriptType } from './metadataMigrationTypes';
import { PackageMigrationScriptType } from './packageMigrationTypes';
export type RecursiveStringArrayType = Array<RecursiveStringArrayType | string>;
export type MigrationTypes = ['css', 'cssMigrations'] | ['js', 'jsMigrations'] | ['metadata', 'metadataMigrations'] | ['package.json', 'packageMigrations'] | ['file', 'fileMigrations'] | ['asset', 'assetMigrations'];
export type MigrationFilenameTypes = 'css-migrations.ts' | 'js-migrations.ts' | 'metadata-migrations.ts' | 'package-migrations.ts' | 'file-migrations.ts' | 'asset-migrations.ts';
export type MigrationScriptTypes<Version extends MigratorApiVersionEnum> = CssMigrationScriptType<Version> | JsMigrationScriptType<Version> | MetadataMigrationScriptType<Version> | PackageMigrationScriptType<Version> | FileMigrationScriptType<Version> | AssetMigrationScriptType<Version>;
export type MigrationApplyToType = 'app' | 'module' | 'app|module';
export type MigrationCommonTypes = {
    applyTo: MigrationApplyToType;
    condition?: () => boolean;
};
export declare enum MigratorApiVersionEnum {
    V0 = "v0",
    V1 = "v1"
}
export type MigrationBundleType<Version extends MigratorApiVersionEnum> = {
    origin: string;
    version: string;
    migratorApiVersion: Version;
    packageMigrations: PackageMigrationScriptType<Version>[];
    cssMigrations?: CssMigrationScriptType<Version>[];
    jsMigrations?: JsMigrationScriptType<Version>[];
    metadataMigrations?: MetadataMigrationScriptType<Version>[];
    fileMigrations?: FileMigrationScriptType<Version>[];
    assetMigrations?: AssetMigrationScriptType<Version>[];
};
export type MigrationsConfigType = {
    package: string;
    currentVersion: string;
    toVersion: string;
    migrations: MigrationBundleType<MigratorApiVersionEnum>[];
}[];
export type MigrationPackageType = {
    exclusionPatterns: string;
    migrationType: string;
    searchPattern: string;
};
export type AnyListOfMigrationScriptType<Version extends MigratorApiVersionEnum> = CssMigrationScriptType<Version>[] & JsMigrationScriptType<Version>[] & MetadataMigrationScriptType<Version>[] & PackageMigrationScriptType<Version>[] & FileMigrationScriptType<Version>[] & AssetMigrationScriptType<Version>[];
export type ConfigMigrationType = {
    package: string;
    currentVersion: string;
    toVersion: string;
    source?: string;
};
export type DevConfigMigrationType = {
    devSource: string;
};
export type ConfigType = {
    migrations: ConfigMigrationType[];
};
export type DevConfigType = {
    migrations: DevConfigMigrationType[];
};
export type DevMigrationsBundleType = {
    package: string;
    devSource: string;
    toVersion: string;
    migrations: MigrationBundleType<MigratorApiVersionEnum>[];
}[];
export type LogsTestType = {
    package: string;
    fromVersion: string;
    toVersion: string;
    nonEmpty?: boolean;
    noUpdates?: boolean;
}[];
export type NpmPackageInfosType = {
    distTags: {
        [key: string]: string;
    };
    versions: string[];
};
export type ValidatorType = (name: string | undefined) => string | boolean | null;
export type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T | U extends Record<string, unknown> ? (Without<T, U> & U) | (Without<U, T> & T) : T | U;
export type ThemeType = {
    name: string;
    baseTheme?: string;
    variableOverrides?: string;
    styleOverrides?: string;
    tokens?: {
        'input-path': string;
        'output-file-name': string;
        'custom-mappings'?: string;
        'custom-transformations'?: string;
    };
};
export type ConfigThemeType = {
    [key: string]: ThemeType;
};
