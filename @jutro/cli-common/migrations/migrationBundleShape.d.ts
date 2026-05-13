export declare const REQUIRED_MIGRATION_EXPORTS: string[];
export declare const MIGRATOR_API_VERSION_EXPORT = "migratorApiVersion";
export declare enum CommandNamesEnum {
    Javascript = "Javascript",
    Css = "Css",
    Metadata = "Metadata",
    Package = "Package",
    File = "specific",
    Asset = "Asset"
}
export declare const MIGRATION_COMMANDS: {
    [key: string]: string;
};
export declare const COMMAND_NAMES: string[];
export type CheckFunctionType = (exportValue: string) => string | boolean | null;
export declare const checkIfAllRequiredExportsArePresentInMigrationBundle: (checkFunction: CheckFunctionType) => boolean;
