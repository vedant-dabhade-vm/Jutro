"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.jutroPlatformPackages = exports.isAJutroDependency = exports.getJutroVersion = exports.getJutroDependency = exports.getDependencyVersion = exports.checkDependencies = void 0;
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _process = _interopRequireDefault(require("process"));
var _semver = require("semver");
var _getConsumerApplicationPackage = require("./getConsumerApplicationPackage");
var _logging = require("./logging");
const jutroPlatformPackages = exports.jutroPlatformPackages = ['@jutro/apd-components-claimcenter-poc', '@jutro/apd-components-poc', '@jutro/apd-components-policycenter-poc', '@jutro/cli-apd', '@jutro/cli-jutro-sdk-common', '@jutro/cli-jutro-sdk-external', '@jutro/cli-jutro-sdk-external-poc', '@jutro/cli-jutro-sdk-internal', '@jutro/flow-components-claimcenter-poc', '@jutro/platform-migrations', '@jutro/sdk-apd-types', '@jutro/sdk-app-wrapper', '@jutro/sdk-claimcenter', '@jutro/sdk-claimcenter-poc', '@jutro/sdk-claimcenter-types', '@jutro/sdk-claims-cloud-policy-integration', '@jutro/sdk-claims-cloud-policy-integration-types', '@jutro/sdk-main', '@jutro/sdk-policycenter', '@jutro/sdk-policycenter-types', '@jutro/sdk-react-wrapper', '@jutro/sdk-toolkit-poc', '@jutro/lab-preview-apd-toolkit'];
const getDependencyVersion = (packageSource, dependencyFilter) => {
  const pkg = (0, _getConsumerApplicationPackage.getConsumerApplicationPackage)(packageSource);
  if (pkg && pkg.dependencies) {
    const dependencies = pkg.dependencies;
    const namedDependencies = Object.keys(dependencies);
    const foundJutroDependency = namedDependencies.find(dependencyFilter);
    if (foundJutroDependency && (0, _semver.valid)(dependencies[foundJutroDependency])) {
      return dependencies[foundJutroDependency];
    }
  }
  return null;
};
exports.getDependencyVersion = getDependencyVersion;
const checkDependencies = (packageSource, key, values) => {
  const pkg = (0, _getConsumerApplicationPackage.getConsumerApplicationPackage)(packageSource);
  if (pkg && pkg[key] && values && !(0, _isEmpty.default)(values)) {
    const deps = pkg[key];
    const namedDependencies = Object.keys(deps);
    const dependenciesKeysToCheck = Object.keys(values);
    const missingDependencies = dependenciesKeysToCheck.filter(dep => !namedDependencies.includes(dep));
    return missingDependencies.reduce((acc, curr) => ({
      ...acc,
      [curr]: values[curr]
    }), {});
  }
  return null;
};
exports.checkDependencies = checkDependencies;
const getJutroVersion = packageJsonPath => {
  const jutroCoreVersion = getDependencyVersion(packageJsonPath !== null && packageJsonPath !== void 0 ? packageJsonPath : "".concat(_process.default.cwd(), "/package.json"), isAJutroDependency);
  if (jutroCoreVersion === null) {
    (0, _logging.logYellow)('package.json does not contain jutro core dependencies.');
  }
  return jutroCoreVersion;
};
exports.getJutroVersion = getJutroVersion;
const getJutroDependency = dependencies => dependencies.find(isAJutroDependency);
exports.getJutroDependency = getJutroDependency;
const isAJutroDependency = dependency => {
  const jutroDependencyMatch = /@jutro\//;
  return jutroDependencyMatch.test(dependency);
};
exports.isAJutroDependency = isAJutroDependency;