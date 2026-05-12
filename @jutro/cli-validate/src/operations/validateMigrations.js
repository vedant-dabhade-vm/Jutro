"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateMigrations = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _difference = _interopRequireDefault(require("lodash/difference"));
var _includes = _interopRequireDefault(require("lodash/includes"));
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
const ignoreDirectory = ['src', 'bin', 'dist', 'node_modules'];
const MIGRATION_FOLDER_STRUCTURE = ['index.ts', 'css-migrations.ts', 'js-migrations.ts', 'metadata-migrations.ts', 'package-migrations.ts', 'file-migrations.ts', 'asset-migrations.ts', 'package.json', 'tsconfig.json'];
const REQUIRED_MIGRATION_TYPES = {
  'css-migrations.ts': 'CssMigrationScriptType',
  'js-migrations.ts': 'JsMigrationScriptType',
  'metadata-migrations.ts': 'MetadataMigrationScriptType',
  'package-migrations.ts': 'PackageMigrationScriptType',
  'file-migrations.ts': 'FileMigrationScriptType',
  'asset-migrations.ts': 'AssetMigrationScriptType'
};
const checkMigrationTsTypes = migrationsDirPath => {
  const errorMessages = [];
  Object.keys(REQUIRED_MIGRATION_TYPES).forEach(migrationFile => {
    const migrationFilePath = (0, _fsExtra.existsSync)((0, _path.join)(migrationsDirPath, migrationFile)) ? (0, _path.join)(migrationsDirPath, migrationFile) : (0, _path.join)(migrationsDirPath, 'src', migrationFile);
    const migrationContent = (0, _fsExtra.readFileSync)(migrationFilePath, 'utf8');
    const migrationTsType = REQUIRED_MIGRATION_TYPES[migrationFile];
    const importTypeRegex = new RegExp("^(import).*{[^}]*\\s".concat(migrationTsType, "(,|\\s)[^}]*}.*('|\")@jutro/types-cli('|\")"), 'gm');
    const requiredMigrationExportType = new RegExp("export .*: .*(".concat(migrationTsType, "<.*>\\[\\])|.*(Array<").concat(migrationTsType, ">)"));
    const regexImportsResult = importTypeRegex.test(migrationContent);
    const regexExportResult = requiredMigrationExportType.test(migrationContent);
    if (!regexImportsResult) {
      errorMessages.push("".concat(migrationFile, " is missing correspondent TS import type ").concat(migrationTsType));
    }
    if (!regexExportResult) {
      errorMessages.push("".concat(migrationFile, " is not using correspondent TS type ").concat(migrationTsType));
    }
  });
  if (errorMessages.length) {
    errorMessages.forEach(error => {
      (0, _cliCommon.logWarn)(error);
    });
    throw new Error("Missing required TS types in ".concat(migrationsDirPath));
  }
};
const checkAssetMigrationSourcePath = migrationsDirPath => {
  const errorMessages = [];
  const assetMigrationsFilename = 'asset-migrations.ts';
  const rootPath = (0, _path.isAbsolute)(migrationsDirPath) ? '' : process.cwd();
  const assetMigrationFilePath = (0, _fsExtra.existsSync)((0, _path.join)(rootPath, migrationsDirPath, assetMigrationsFilename)) ? (0, _path.join)(rootPath, migrationsDirPath, assetMigrationsFilename) : (0, _path.join)(rootPath, migrationsDirPath, 'src', assetMigrationsFilename);
  const _ref = require(assetMigrationFilePath),
    assetMigrations = _ref.assetMigrations;
  assetMigrations.forEach(migration => {
    if (migration.action === 'ADD') {
      if (!(0, _path.isAbsolute)(migration.source)) {
        errorMessages.push("\"".concat(migration.description, "\" should use an absolute path as a source, received ").concat(migration.source));
      }
      if (!(0, _fsExtra.existsSync)(migration.source)) {
        errorMessages.push("\"".concat(migration.description, "\" should point to a valid file or folder"));
      }
    }
  });
  if (errorMessages.length) {
    errorMessages.forEach(error => {
      (0, _cliCommon.logWarn)(error);
    });
    throw new Error("Error(s) found in asset migration source path at ".concat(migrationsDirPath));
  }
};
const validateMigrationDirectory = (dirStructure, pathToMigrationsDir) => {
  if (dirStructure.length) {
    for (const migrationDirectoryName of dirStructure) {
      migrationDirectoryValidation((0, _path.join)(pathToMigrationsDir, migrationDirectoryName));
    }
  } else {
    migrationDirectoryValidation(pathToMigrationsDir);
  }
};
const migrationDirectoryValidation = migrationDirPath => {
  (0, _cliCommon.logGreen)("Validating ".concat(migrationDirPath));
  let existingFiles = (0, _fsExtra.readdirSync)(migrationDirPath);
  if ((0, _fsExtra.existsSync)((0, _path.join)(migrationDirPath, 'src'))) {
    existingFiles = existingFiles.concat((0, _fsExtra.readdirSync)((0, _path.join)(migrationDirPath, 'src')));
  }
  const missingMigrationFiles = (0, _difference.default)(MIGRATION_FOLDER_STRUCTURE, existingFiles);
  if (missingMigrationFiles.length) {
    const missingFiles = missingMigrationFiles.join(', ');
    throw new Error("".concat(missingFiles, " files are missing from ").concat(migrationDirPath));
  }
  const migration = require((0, _fsExtra.existsSync)((0, _path.resolve)(migrationDirPath, 'index.ts')) ? (0, _path.resolve)(migrationDirPath, 'index.ts') : (0, _path.resolve)(migrationDirPath, 'src', 'index.ts'));
  let migrationExports = Object.keys(migration);
  if ('default' in migration) {
    migrationExports = Object.keys(migration.default);
  }
  const checkExportsFunction = exportValue => migrationExports.includes(exportValue) && migrationExports.includes(_cliCommon.MIGRATOR_API_VERSION_EXPORT);
  if (!(0, _cliCommon.checkIfAllRequiredExportsArePresentInMigrationBundle)(checkExportsFunction)) {
    throw new Error("".concat((0, _path.join)(migrationDirPath, 'index.ts'), " is missing one or more of the required exports. Bundle must have at least the following exports (").concat([..._cliCommon.REQUIRED_MIGRATION_EXPORTS, _cliCommon.MIGRATOR_API_VERSION_EXPORT].join(', '), ")"));
  }
  const packageJsonPath = (0, _path.join)(migrationDirPath, 'package.json');
  const packageJsonContent = (0, _fsExtra.readJsonSync)(packageJsonPath);
  if (!packageJsonContent.name || !packageJsonContent.version) {
    throw new Error("name or version is not defined in package.json: ".concat(packageJsonPath));
  }
  checkMigrationTsTypes(migrationDirPath);
  checkAssetMigrationSourcePath(migrationDirPath);
  (0, _cliCommon.logSuccess)("Successfully validated ".concat(migrationDirPath, "\n"));
};
const validateMigrations = pathToMigrationsDir => {
  if (!(0, _fsExtra.existsSync)(pathToMigrationsDir)) {
    throw new Error('Directory does not exist');
  }
  const dirStructure = (0, _fsExtra.readdirSync)(pathToMigrationsDir, {
    withFileTypes: true
  }).filter(filename => filename.isDirectory() && !(0, _includes.default)(ignoreDirectory, filename.name)).map(filename => filename.name);
  validateMigrationDirectory(dirStructure, pathToMigrationsDir);
};
exports.validateMigrations = validateMigrations;