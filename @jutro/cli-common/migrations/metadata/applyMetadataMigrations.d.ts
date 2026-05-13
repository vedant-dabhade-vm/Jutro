import { MetadataMigrationScriptType, MigrationBundleType, MigratorApiVersionEnum } from '@jutro/types-cli';
export declare const applyMetadataMigrations: (fileNamePattern: string, schemaFileNamePattern: string, toVersion: string) => (metadataMigrations: MetadataMigrationScriptType<MigratorApiVersionEnum>[]) => void;
export declare const applyMetadataMigration: (fileNamePattern: string, schemaFileNamePattern: string) => (migrationBundle: MigrationBundleType<MigratorApiVersionEnum>, fromVersion: string | null, packagePath?: string) => void;
