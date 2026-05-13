"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyMetadataMigrations = exports.applyMetadataMigration = void 0;
var _commentJson = require("comment-json");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _isObject = _interopRequireDefault(require("lodash/isObject"));
var _pipe = _interopRequireDefault(require("lodash/fp/pipe"));
var _cliCommon = require("@jutro/cli-common");
var _filters = require("./filters");
var _helpers = require("./helpers");
const embedSchemaIntoFileMetadata = schemaFile => fileMetadata => ({
  ...fileMetadata,
  ...(schemaFile && (!fileMetadata.$schema || fileMetadata.$schema !== schemaFile) ? {
    $schema: schemaFile
  } : {})
});
const applyActionRecursively = (action, metadataToMigrate) => {
  for (const prop in metadataToMigrate) {
    if ((0, _isObject.default)(metadataToMigrate[prop]) && metadataToMigrate[prop]) {
      const modifiedMetadataItem = action(metadataToMigrate[prop], _filters.createFilter);
      if (modifiedMetadataItem) {
        metadataToMigrate[prop] = modifiedMetadataItem;
      }
      applyActionRecursively(action, metadataToMigrate[prop]);
    }
  }
  return metadataToMigrate;
};
const migrateMetadata = (migrationScript, metadataToMigrate, schemaFile) => {
  const rootMetadataModified = migrationScript.action(metadataToMigrate, _filters.createFilter);
  const modifiedMetadata = rootMetadataModified !== null && rootMetadataModified !== void 0 ? rootMetadataModified : metadataToMigrate;
  const migratedMetadata = applyActionRecursively(migrationScript.action, modifiedMetadata);
  return (0, _pipe.default)(embedSchemaIntoFileMetadata(schemaFile))(migratedMetadata);
};
const applyMetadataMigrations = (fileNamePattern, schemaFileNamePattern, toVersion) => metadataMigrations => {
  const schemaFiles = (0, _helpers.getAllSchemaFiles)(schemaFileNamePattern);
  const filesToMigrate = (0, _glob.sync)(fileNamePattern, {
    ignore: (0, _cliCommon.ignorePatterns)()
  });
  filesToMigrate.forEach(fileToMigrate => {
    const fileMetadata = (0, _helpers.parseMetadataFromFile)(fileToMigrate);
    if ((0, _helpers.isFileAbleToBeMigrated)(fileMetadata, toVersion)) {
      const schemaFile = (0, _helpers.getSchemaFile)(schemaFiles, fileToMigrate);
      try {
        const migratedFile = metadataMigrations.filter(_cliCommon.verifyMigrationCondition).reduce((metadataBeingMigrated, migrationScript) => {
          (0, _cliCommon.migrationScriptLog)(migrationScript.description);
          return migrateMetadata(migrationScript, metadataBeingMigrated, schemaFile);
        }, fileMetadata);
        (0, _fsExtra.writeFileSync)((0, _helpers.getFilePathName)(fileToMigrate), (0, _commentJson.stringify)(migratedFile, null, 2));
      } catch (error) {
        (0, _cliCommon.migrationScriptLogError)("at ".concat(fileToMigrate), error);
      }
    }
  });
};
exports.applyMetadataMigrations = applyMetadataMigrations;
const applyMetadataMigration = (fileNamePattern, schemaFileNamePattern) => (migrationBundle, fromVersion, packagePath) => (0, _cliCommon.applySingleMigration)(fromVersion, migrationBundle, applyMetadataMigrations(fileNamePattern, schemaFileNamePattern, migrationBundle.version), ['metadata', 'metadataMigrations'], packagePath);
exports.applyMetadataMigration = applyMetadataMigration;