"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.checkIfAllRequiredExportsArePresentInMigrationBundle = exports.REQUIRED_MIGRATION_EXPORTS = exports.MIGRATOR_API_VERSION_EXPORT = exports.MIGRATION_COMMANDS = exports.CommandNamesEnum = exports.COMMAND_NAMES = void 0;
const REQUIRED_MIGRATION_EXPORTS = exports.REQUIRED_MIGRATION_EXPORTS = ['origin', 'version', 'packageMigrations'];
const MIGRATOR_API_VERSION_EXPORT = exports.MIGRATOR_API_VERSION_EXPORT = 'migratorApiVersion';
let CommandNamesEnum = exports.CommandNamesEnum = function (CommandNamesEnum) {
  CommandNamesEnum["Javascript"] = "Javascript";
  CommandNamesEnum["Css"] = "Css";
  CommandNamesEnum["Metadata"] = "Metadata";
  CommandNamesEnum["Package"] = "Package";
  CommandNamesEnum["File"] = "specific";
  CommandNamesEnum["Asset"] = "Asset";
  return CommandNamesEnum;
}({});
const MIGRATION_COMMANDS = exports.MIGRATION_COMMANDS = {
  [CommandNamesEnum.Javascript]: 'jsMigrations',
  [CommandNamesEnum.Css]: 'cssMigrations',
  [CommandNamesEnum.Metadata]: 'metadataMigrations',
  [CommandNamesEnum.Package]: 'packageMigrations',
  [CommandNamesEnum.File]: 'fileMigrations',
  [CommandNamesEnum.Asset]: 'assetMigrations'
};
const COMMAND_NAMES = exports.COMMAND_NAMES = Object.keys(MIGRATION_COMMANDS);
const checkIfAllRequiredExportsArePresentInMigrationBundle = checkFunction => REQUIRED_MIGRATION_EXPORTS.every(checkFunction);
exports.checkIfAllRequiredExportsArePresentInMigrationBundle = checkIfAllRequiredExportsArePresentInMigrationBundle;