"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateDependencies = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _depcheck = _interopRequireDefault(require("depcheck"));
var _fsExtra = require("fs-extra");
var _get = _interopRequireDefault(require("lodash/get"));
var _isNil = _interopRequireDefault(require("lodash/isNil"));
var _size = _interopRequireDefault(require("lodash/size"));
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const getStrictVersionViolations = (packageRoot, ignores) => {
  const fieldsToValidate = ['dependencies', 'devDependencies', 'peerDependencies', 'engines', 'resolutions'];
  const packageJSON = Object.entries((0, _fsExtra.readJsonSync)((0, _path.join)(packageRoot, 'package.json'))).filter(field => {
    const _field = (0, _slicedToArray2.default)(field, 1),
      fieldName = _field[0];
    return fieldsToValidate.includes(fieldName);
  });
  const violations = packageJSON.reduce((results, currentField) => {
    const _ref = currentField,
      _ref2 = (0, _slicedToArray2.default)(_ref, 2),
      fieldValues = _ref2[1];
    const dependenciesArray = Object.entries(fieldValues);
    dependenciesArray.forEach(_ref3 => {
      let _ref4 = (0, _slicedToArray2.default)(_ref3, 2),
        dependency = _ref4[0],
        version = _ref4[1];
      if ((version.includes('~') || version.includes('^')) && !ignores.filter(ignore => new RegExp(ignore).test(dependency)).length) {
        results.push([dependency, version]);
      }
    });
    return results;
  }, []);
  return violations;
};
const getFlattenedDependencies = (fieldsToCheck, templatePackage) => fieldsToCheck.reduce((acc, type) => ({
  ...acc,
  ...templatePackage[type]
}), {});
const getUniquePackages = (packageJson, fields) => {
  const flattenedListOfAllDependencies = getFlattenedDependencies(fields, packageJson);
  return Object.keys(flattenedListOfAllDependencies).filter(dependency => {
    const isDependency = !!(0, _get.default)(packageJson, ['dependencies', dependency]);
    const isDevDependency = !!(0, _get.default)(packageJson, ['devDependencies', dependency]);
    const isPeerDependency = !!(0, _get.default)(packageJson, ['peerDependencies', dependency]);
    return !(isDependency && isDevDependency) && !(isDependency && isPeerDependency) && !(isDevDependency && isPeerDependency);
  });
};
const getDuplicateDependencies = packageRoot => {
  const fieldsToValidate = ['dependencies', 'devDependencies', 'peerDependencies'];
  const packageJson = (0, _fsExtra.readJsonSync)((0, _path.join)(packageRoot, 'package.json'));
  const uniquePackages = getUniquePackages(packageJson, fieldsToValidate);
  const duplicateDependencies = fieldsToValidate.reduce((duplicates, field) => {
    if (!(0, _isNil.default)(packageJson[field])) {
      const dependencies = Object.keys(packageJson[field]).filter(element => !uniquePackages.includes(element));
      dependencies.forEach(dependency => {
        duplicates.push([field, dependency]);
      });
    }
    return duplicates;
  }, []);
  return duplicateDependencies;
};
const evaluateViolations = (_ref5, duplicateDependencies, strictViolations) => {
  let dependencies = _ref5.dependencies,
    devDependencies = _ref5.devDependencies,
    missing = _ref5.missing,
    invalidFiles = _ref5.invalidFiles,
    invalidDirs = _ref5.invalidDirs;
  let checkFailed = false;
  if (dependencies && dependencies.length || devDependencies && devDependencies.length || missing && (0, _size.default)(missing) || invalidFiles && (0, _size.default)(invalidFiles) || invalidDirs && (0, _size.default)(invalidDirs)) {
    const logDependencyWithFile = dependencyObject => {
      Object.entries(dependencyObject).forEach(_ref6 => {
        let _ref7 = (0, _slicedToArray2.default)(_ref6, 2),
          dependency = _ref7[0],
          files = _ref7[1];
        return (0, _cliCommon.logWarn)("".concat(dependency, " used in:\n").concat(Array.isArray(files) ? files.join(',\n') : files));
      });
    };
    const logInvalid = invalidObject => (0, _cliCommon.logWarn)(Object.entries(invalidObject).map(_ref8 => {
      let _ref9 = (0, _slicedToArray2.default)(_ref8, 2),
        filePath = _ref9[0],
        message = _ref9[1];
      return "---> ".concat(filePath, ": ").concat(message);
    }).join('\n'));
    if (dependencies.length) {
      (0, _cliCommon.logWarn)("Unused dependencies:\n".concat(dependencies.join('\n')));
    }
    if (devDependencies.length) {
      (0, _cliCommon.logWarn)("Unused dev dependencies:\n".concat(devDependencies.join('\n')));
    }
    if ((0, _size.default)(missing)) {
      (0, _cliCommon.logWarn)('Missing dependencies:\n');
      logDependencyWithFile(missing);
    }
    if ((0, _size.default)(invalidFiles)) {
      (0, _cliCommon.logWarn)('Invalid files:\n');
      logInvalid(invalidFiles);
    }
    if ((0, _size.default)(invalidDirs)) {
      (0, _cliCommon.logWarn)('Invalid dirs:\n');
      logInvalid(invalidDirs);
    }
    checkFailed = true;
  }
  if (duplicateDependencies.length) {
    duplicateDependencies.forEach(_ref10 => {
      let _ref11 = (0, _slicedToArray2.default)(_ref10, 2),
        field = _ref11[0],
        dependency = _ref11[1];
      (0, _cliCommon.logWarn)("Duplicate dependency found in ".concat(field, ": ").concat(dependency));
    });
    checkFailed = true;
  }
  if (strictViolations.length) {
    (0, _cliCommon.logWarn)('Please ensure the following dependencies are using strict versions:');
    strictViolations.forEach(_ref12 => {
      let _ref13 = (0, _slicedToArray2.default)(_ref12, 2),
        dependency = _ref13[0],
        version = _ref13[1];
      return (0, _cliCommon.logWarn)("---> ".concat(dependency, ": ").concat(version));
    });
    checkFailed = true;
  }
  if (checkFailed) {
    throw Error('Dependency check has FAILED');
  }
};
const validateDependencies = async packageRoot => {
  var _depCheckOptions$opti;
  (0, _cliCommon.logGreen)("Validating dependencies for package: ".concat(packageRoot));
  let depCheckOptions = {
    options: {}
  };
  if (!(0, _fsExtra.existsSync)((0, _path.join)(packageRoot, '.depcheckrc.js'))) {
    (0, _cliCommon.logWarn)("No .depcheckrc.js found at ".concat(packageRoot));
  } else {
    depCheckOptions = await Promise.resolve("".concat((0, _path.join)(packageRoot, '.depcheckrc.js'))).then(s => _interopRequireWildcard(require(s)));
  }
  const unusedDependencies = await (0, _depcheck.default)(packageRoot, depCheckOptions.options);
  const duplicateDependencies = getDuplicateDependencies(packageRoot);
  const strictViolations = getStrictVersionViolations(packageRoot, ((_depCheckOptions$opti = depCheckOptions.options) === null || _depCheckOptions$opti === void 0 ? void 0 : _depCheckOptions$opti.ignoreMatches) || []);
  evaluateViolations(unusedDependencies, duplicateDependencies, strictViolations);
};
exports.validateDependencies = validateDependencies;