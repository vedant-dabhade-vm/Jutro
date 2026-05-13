"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyPackageMigrations = exports.applyPackageMigration = void 0;
var _fsExtra = require("fs-extra");
var _cloneDeep = _interopRequireDefault(require("lodash/cloneDeep"));
var _flow = _interopRequireDefault(require("lodash/flow"));
var _isEqual = _interopRequireDefault(require("lodash/isEqual"));
var _keys = _interopRequireDefault(require("lodash/keys"));
var _pick = _interopRequireDefault(require("lodash/pick"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _typesCli = require("@jutro/types-cli");
var _packageMigrations = require("./migration-versions/packageMigrations");
var _packageMigrationsV = require("./migration-versions/packageMigrationsV1");
var _removeDuplicatedDependencies = require("./removeDuplicatedDependencies");
const sortPackageDependencies = packageJson => {
  const sortedPackageJson = (0, _cloneDeep.default)(packageJson);
  sortedPackageJson.dependencies = (0, _flow.default)(_keys.default, deps => deps.sort(), sortedDeps => (0, _pick.default)(packageJson.dependencies, sortedDeps))(packageJson.dependencies);
  if (sortedPackageJson.devDependencies) {
    sortedPackageJson.devDependencies = (0, _flow.default)(_keys.default, deps => deps.sort(), sortedDeps => (0, _pick.default)(packageJson.devDependencies, sortedDeps))(packageJson.devDependencies);
  }
  if (sortedPackageJson.peerDependencies) {
    sortedPackageJson.peerDependencies = (0, _flow.default)(_keys.default, deps => deps.sort(), sortedDeps => (0, _pick.default)(packageJson.peerDependencies, sortedDeps))(packageJson.peerDependencies);
  }
  return sortedPackageJson;
};
const applyPackageMigrations = strictVersion => function (packageMigrationScripts) {
  let packagePath = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "".concat(_process.default.cwd(), "/package.json");
  let migratorApiVersion = arguments.length > 2 ? arguments[2] : undefined;
  const packageSource = (0, _cliCommon.getConsumerApplicationPackage)(packagePath);
  const migratedPackage = (0, _removeDuplicatedDependencies.removeDuplicatedDependencies)(packageMigrationScripts.filter(_cliCommon.verifyMigrationCondition).reduce((packageBeingMigrated, migrationScript) => {
    (0, _cliCommon.migrationScriptLog)(migrationScript.description);
    if (migratorApiVersion === _typesCli.MigratorApiVersionEnum.V1) {
      return (0, _packageMigrationsV.applyPackageMigrationAction)(migrationScript.action, packageBeingMigrated, strictVersion);
    }
    return (0, _packageMigrations.applyPackageMigrationAction)(migrationScript.action, packageBeingMigrated, strictVersion);
  }, (0, _cloneDeep.default)(packageSource)));
  if (packageMigrationScripts.length === 0 && (0, _isEqual.default)(migratedPackage, packageSource)) {
    (0, _cliCommon.logGreen)('package.json is up to date. No changes made');
  }
  (0, _fsExtra.outputJSONSync)(packagePath, sortPackageDependencies(migratedPackage), {
    spaces: 2
  });
};
exports.applyPackageMigrations = applyPackageMigrations;
const applyPackageMigration = strictVersion => (migrationsBundles, fromVersion, packagePath) => (0, _cliCommon.applySingleMigration)(fromVersion, migrationsBundles, applyPackageMigrations(strictVersion), ['package.json', 'packageMigrations'], (0, _path.join)(packagePath !== null && packagePath !== void 0 ? packagePath : _process.default.cwd(), 'package.json'));
exports.applyPackageMigration = applyPackageMigration;