"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getMigrationTypeListFromBundle = exports.applySingleMigration = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _intersection = _interopRequireDefault(require("lodash/intersection"));
var _cliCommon = require("@jutro/cli-common");
const applySingleMigration = (fromVersion, migrationBundle, migrationApplier, type, packagePath) => {
  const _type = (0, _slicedToArray2.default)(type, 2),
    migrationType = _type[0],
    migrationScriptsKey = _type[1];
  (0, _cliCommon.migrationLog)("Started: ".concat(migrationType, " update"), migrationBundle.origin, fromVersion, migrationBundle.version);
  migrationApplier(migrationBundle[migrationScriptsKey], packagePath, migrationBundle.migratorApiVersion);
  (0, _cliCommon.migrationLog)("Finished: ".concat(migrationType, " update"), migrationBundle.origin, fromVersion, migrationBundle.version);
};
exports.applySingleMigration = applySingleMigration;
const getMigrationTypeListFromBundle = migration => {
  const COMMAND_IN_MIGRATION_BUNDLE = (0, _intersection.default)(Object.keys(migration), Object.values(_cliCommon.MIGRATION_COMMANDS));
  const COMMAND_NAMES_FILTERED = _cliCommon.COMMAND_NAMES.filter(key => COMMAND_IN_MIGRATION_BUNDLE.includes(_cliCommon.MIGRATION_COMMANDS[key]));
  return COMMAND_NAMES_FILTERED;
};
exports.getMigrationTypeListFromBundle = getMigrationTypeListFromBundle;