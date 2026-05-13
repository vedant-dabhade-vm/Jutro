import { MigrationCommonTypes } from '@jutro/types-cli';
export declare const verifyMigrationCondition: <T extends MigrationCommonTypes & {
    description?: string | undefined;
}>(migrationScript: T) => boolean;
