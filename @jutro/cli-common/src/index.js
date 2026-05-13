"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  BaseCommand: true,
  customPackageFolderStructure: true,
  dependenciesVersions: true,
  folderStructure: true,
  checkAppInstallation: true,
  notInstalledMessage: true,
  Config: true,
  customRegexValidation: true,
  validateEmail: true,
  validateName: true,
  validatePath: true,
  validateWriteablePath: true,
  validateVersion: true,
  validateProjectPath: true,
  validateNodeModulesPath: true,
  validateUrl: true,
  getConsumerApplicationPackage: true,
  checkDependencies: true,
  getDependencyVersion: true,
  getJutroDependency: true,
  getJutroVersion: true,
  jutroPlatformPackages: true,
  ignoreConsumersDefaultFiles: true,
  ignorePatterns: true,
  ALL_FILES_PATTERN: true,
  runLinters: true,
  applySingleMigration: true,
  getMigrationTypeListFromBundle: true,
  applyJsMigration: true,
  applyJsMigrations: true,
  formatWithPrettier: true,
  registerCodemodActions: true,
  stripNewlines: true,
  applyMetadataMigration: true,
  applyMetadataMigrations: true,
  createFilter: true,
  parseMetadataFromFile: true,
  checkIfAllRequiredExportsArePresentInMigrationBundle: true,
  CommandNamesEnum: true,
  COMMAND_NAMES: true,
  MIGRATION_COMMANDS: true,
  REQUIRED_MIGRATION_EXPORTS: true,
  MIGRATOR_API_VERSION_EXPORT: true,
  applyPackageMigration: true,
  applyPackageMigrations: true,
  verifyMigrationCondition: true,
  generateMockNodeModulesDir: true
};
Object.defineProperty(exports, "ALL_FILES_PATTERN", {
  enumerable: true,
  get: function () {
    return _linters.ALL_FILES_PATTERN;
  }
});
Object.defineProperty(exports, "BaseCommand", {
  enumerable: true,
  get: function () {
    return _BaseCommand.default;
  }
});
Object.defineProperty(exports, "COMMAND_NAMES", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.COMMAND_NAMES;
  }
});
Object.defineProperty(exports, "CommandNamesEnum", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.CommandNamesEnum;
  }
});
Object.defineProperty(exports, "Config", {
  enumerable: true,
  get: function () {
    return _Config.Config;
  }
});
Object.defineProperty(exports, "MIGRATION_COMMANDS", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.MIGRATION_COMMANDS;
  }
});
Object.defineProperty(exports, "MIGRATOR_API_VERSION_EXPORT", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.MIGRATOR_API_VERSION_EXPORT;
  }
});
Object.defineProperty(exports, "REQUIRED_MIGRATION_EXPORTS", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.REQUIRED_MIGRATION_EXPORTS;
  }
});
Object.defineProperty(exports, "applyJsMigration", {
  enumerable: true,
  get: function () {
    return _js.applyJsMigration;
  }
});
Object.defineProperty(exports, "applyJsMigrations", {
  enumerable: true,
  get: function () {
    return _js.applyJsMigrations;
  }
});
Object.defineProperty(exports, "applyMetadataMigration", {
  enumerable: true,
  get: function () {
    return _applyMetadataMigrations.applyMetadataMigration;
  }
});
Object.defineProperty(exports, "applyMetadataMigrations", {
  enumerable: true,
  get: function () {
    return _applyMetadataMigrations.applyMetadataMigrations;
  }
});
Object.defineProperty(exports, "applyPackageMigration", {
  enumerable: true,
  get: function () {
    return _applyPackageMigrations.applyPackageMigration;
  }
});
Object.defineProperty(exports, "applyPackageMigrations", {
  enumerable: true,
  get: function () {
    return _applyPackageMigrations.applyPackageMigrations;
  }
});
Object.defineProperty(exports, "applySingleMigration", {
  enumerable: true,
  get: function () {
    return _applySingleMigration.applySingleMigration;
  }
});
Object.defineProperty(exports, "checkAppInstallation", {
  enumerable: true,
  get: function () {
    return _checkAppInstallation.checkAppInstallation;
  }
});
Object.defineProperty(exports, "checkDependencies", {
  enumerable: true,
  get: function () {
    return _getDependencyVersion.checkDependencies;
  }
});
Object.defineProperty(exports, "checkIfAllRequiredExportsArePresentInMigrationBundle", {
  enumerable: true,
  get: function () {
    return _migrationBundleShape.checkIfAllRequiredExportsArePresentInMigrationBundle;
  }
});
Object.defineProperty(exports, "createFilter", {
  enumerable: true,
  get: function () {
    return _filters.createFilter;
  }
});
exports.customPackageFolderStructure = void 0;
Object.defineProperty(exports, "customRegexValidation", {
  enumerable: true,
  get: function () {
    return _flagValidators.customRegexValidation;
  }
});
exports.folderStructure = exports.dependenciesVersions = void 0;
Object.defineProperty(exports, "formatWithPrettier", {
  enumerable: true,
  get: function () {
    return _js.formatWithPrettier;
  }
});
Object.defineProperty(exports, "generateMockNodeModulesDir", {
  enumerable: true,
  get: function () {
    return _testingUtilities.generateMockNodeModulesDir;
  }
});
Object.defineProperty(exports, "getConsumerApplicationPackage", {
  enumerable: true,
  get: function () {
    return _getConsumerApplicationPackage.getConsumerApplicationPackage;
  }
});
Object.defineProperty(exports, "getDependencyVersion", {
  enumerable: true,
  get: function () {
    return _getDependencyVersion.getDependencyVersion;
  }
});
Object.defineProperty(exports, "getJutroDependency", {
  enumerable: true,
  get: function () {
    return _getDependencyVersion.getJutroDependency;
  }
});
Object.defineProperty(exports, "getJutroVersion", {
  enumerable: true,
  get: function () {
    return _getDependencyVersion.getJutroVersion;
  }
});
Object.defineProperty(exports, "getMigrationTypeListFromBundle", {
  enumerable: true,
  get: function () {
    return _applySingleMigration.getMigrationTypeListFromBundle;
  }
});
Object.defineProperty(exports, "ignoreConsumersDefaultFiles", {
  enumerable: true,
  get: function () {
    return _ignorePatterns.ignoreConsumersDefaultFiles;
  }
});
Object.defineProperty(exports, "ignorePatterns", {
  enumerable: true,
  get: function () {
    return _ignorePatterns.ignorePatterns;
  }
});
Object.defineProperty(exports, "jutroPlatformPackages", {
  enumerable: true,
  get: function () {
    return _getDependencyVersion.jutroPlatformPackages;
  }
});
Object.defineProperty(exports, "notInstalledMessage", {
  enumerable: true,
  get: function () {
    return _checkAppInstallation.notInstalledMessage;
  }
});
Object.defineProperty(exports, "parseMetadataFromFile", {
  enumerable: true,
  get: function () {
    return _helpers.parseMetadataFromFile;
  }
});
Object.defineProperty(exports, "registerCodemodActions", {
  enumerable: true,
  get: function () {
    return _js.registerCodemodActions;
  }
});
Object.defineProperty(exports, "runLinters", {
  enumerable: true,
  get: function () {
    return _linters.runLinters;
  }
});
Object.defineProperty(exports, "stripNewlines", {
  enumerable: true,
  get: function () {
    return _js.stripNewlines;
  }
});
Object.defineProperty(exports, "validateEmail", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateEmail;
  }
});
Object.defineProperty(exports, "validateName", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateName;
  }
});
Object.defineProperty(exports, "validateNodeModulesPath", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateNodeModulesPath;
  }
});
Object.defineProperty(exports, "validatePath", {
  enumerable: true,
  get: function () {
    return _flagValidators.validatePath;
  }
});
Object.defineProperty(exports, "validateProjectPath", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateProjectPath;
  }
});
Object.defineProperty(exports, "validateUrl", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateUrl;
  }
});
Object.defineProperty(exports, "validateVersion", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateVersion;
  }
});
Object.defineProperty(exports, "validateWriteablePath", {
  enumerable: true,
  get: function () {
    return _flagValidators.validateWriteablePath;
  }
});
Object.defineProperty(exports, "verifyMigrationCondition", {
  enumerable: true,
  get: function () {
    return _verifyMigrationCondition.verifyMigrationCondition;
  }
});
var _BaseCommand = _interopRequireDefault(require("./BaseCommand"));
var customPackageFolderStructure = _interopRequireWildcard(require("./custom-package-folder-structure.json"));
exports.customPackageFolderStructure = customPackageFolderStructure;
var dependenciesVersions = _interopRequireWildcard(require("./dependenciesVersions.json"));
exports.dependenciesVersions = dependenciesVersions;
var folderStructure = _interopRequireWildcard(require("./folder-structure.json"));
exports.folderStructure = folderStructure;
var _checkAppInstallation = require("./checkAppInstallation");
var _Config = require("./Config");
var _flagValidators = require("./flagValidators");
var _getConsumerApplicationPackage = require("./getConsumerApplicationPackage");
var _getDependencyVersion = require("./getDependencyVersion");
var _ignorePatterns = require("./ignorePatterns");
var _linters = require("./linters");
var _logging = require("./logging");
Object.keys(_logging).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _logging[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _logging[key];
    }
  });
});
var _applySingleMigration = require("./migrations/applySingleMigration");
var _js = require("./migrations/js");
var _applyMetadataMigrations = require("./migrations/metadata/applyMetadataMigrations");
var _filters = require("./migrations/metadata/filters");
var _helpers = require("./migrations/metadata/helpers");
var _migrationBundleShape = require("./migrations/migrationBundleShape");
var _applyPackageMigrations = require("./migrations/package/applyPackageMigrations");
var _verifyMigrationCondition = require("./migrations/verifyMigrationCondition");
var _outputLogo = require("./outputLogo");
Object.keys(_outputLogo).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _outputLogo[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _outputLogo[key];
    }
  });
});
var _testingUtilities = require("./testingUtilities");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }