"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyJsMigrations = exports.applyJsMigration = void 0;
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _jscodeshift = _interopRequireDefault(require("jscodeshift"));
var _minimatch = _interopRequireDefault(require("minimatch"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _actions = require("./actions");
_jscodeshift.default.use(_actions.registerCodemodActions);
const applyJsMigrationAction = (fileToMigrate, migrationScript, parser) => {
  const jscodeshiftParser = parser ? _jscodeshift.default.withParser(parser) : _jscodeshift.default;
  const sourcePath = (0, _path.resolve)(_process.default.cwd(), fileToMigrate);
  const source = (0, _fsExtra.readFileSync)(sourcePath).toString();
  let migratedFile = source;
  const shouldExcludeFile = migrationScript.exclude && (0, _minimatch.default)(sourcePath, migrationScript.exclude);
  const shouldIncludeFile = !migrationScript.include || (0, _minimatch.default)(sourcePath, migrationScript.include);
  const shouldMigrateFile = !shouldExcludeFile && shouldIncludeFile;
  const jscodeshiftMigratedFile = parser ? jscodeshiftParser(migratedFile) : (0, _jscodeshift.default)(migratedFile);
  if (shouldMigrateFile) {
    const parsed = migrationScript.action(jscodeshiftMigratedFile);
    migratedFile = parsed.toSource({
      trailingComma: true,
      quote: 'single'
    });
  }
  return migratedFile;
};
const applyJsMigrations = (jsFileNamePattern, ignorePathPatterns) => (jsMigrations, parser) => {
  const filesToMigrate = (0, _glob.sync)(jsFileNamePattern, {
    ignore: ignorePathPatterns || (0, _cliCommon.ignorePatterns)()
  });
  jsMigrations.forEach(migrationScript => {
    if (!(0, _cliCommon.verifyMigrationCondition)(migrationScript)) {
      return;
    }
    if (!migrationScript.silent) {
      (0, _cliCommon.migrationScriptLog)(migrationScript.description);
    }
    filesToMigrate.forEach(fileToMigrate => {
      try {
        const useTsxParser = fileToMigrate.endsWith('.ts') || fileToMigrate.endsWith('.tsx') ? 'tsx' : parser;
        const migratedFile = applyJsMigrationAction(fileToMigrate, migrationScript, useTsxParser);
        if (migratedFile.length > 0) {
          (0, _fsExtra.writeFileSync)(fileToMigrate, migratedFile);
        }
      } catch (error) {
        (0, _cliCommon.migrationScriptLogError)(migrationScript.description, error);
      }
    });
  });
};
exports.applyJsMigrations = applyJsMigrations;
const applyJsMigration = fileNamePattern => (migrationBundle, fromVersion, packagePath) => (0, _cliCommon.applySingleMigration)(fromVersion, migrationBundle, applyJsMigrations(fileNamePattern), ['js', 'jsMigrations'], packagePath);
exports.applyJsMigration = applyJsMigration;