"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.removeDuplicatedDependencies = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
require("core-js/modules/web.dom-collections.iterator.js");
var _get = _interopRequireDefault(require("lodash/get"));
var _intersectionBy = _interopRequireDefault(require("lodash/intersectionBy"));
var _merge = _interopRequireDefault(require("lodash/merge"));
var _omit = _interopRequireDefault(require("lodash/omit"));
var _toPairs = _interopRequireDefault(require("lodash/toPairs"));
var _cliCommon = require("@jutro/cli-common");
const removeDuplicatedDependencies = packageSource => {
  const dependencies = (0, _toPairs.default)(packageSource.dependencies);
  const devDependencies = (0, _toPairs.default)(packageSource.devDependencies);
  const peerDependencies = (0, _toPairs.default)(packageSource.peerDependencies);
  const duplicatedDependencies = [...(0, _intersectionBy.default)(dependencies, devDependencies, 0), ...(0, _intersectionBy.default)(dependencies, peerDependencies, 0)];
  return duplicatedDependencies.reduce((packageBeingMigrated, _ref) => {
    let _ref2 = (0, _slicedToArray2.default)(_ref, 2),
      dependency = _ref2[0],
      version = _ref2[1];
    const isExistentOnDepencies = !!(0, _get.default)(packageSource, ['dependencies', dependency]);
    const isExistentOnDevDependencies = !!(0, _get.default)(packageSource, ['devDependencies', dependency]);
    const isExistentOnPeerDepencies = !!(0, _get.default)(packageSource, ['peerDependencies', dependency]);
    if (!isExistentOnDepencies) {
      (0, _cliCommon.logYellow)("Including duplicated dependency (".concat(dependency, ") at dependencies"));
      packageBeingMigrated.dependencies = (0, _merge.default)(packageBeingMigrated.dependencies, {
        [dependency]: version
      });
    }
    if (isExistentOnDevDependencies) {
      (0, _cliCommon.logYellow)("Removing duplicated dependency (".concat(dependency, ") from devDependencies"));
      packageBeingMigrated.devDependencies = (0, _omit.default)(packageBeingMigrated.devDependencies, dependency);
    }
    if (isExistentOnPeerDepencies) {
      (0, _cliCommon.logYellow)("Removing duplicated dependency (".concat(dependency, ") from peerDependencies"));
      packageBeingMigrated.peerDependencies = (0, _omit.default)(packageBeingMigrated.peerDependencies, dependency);
    }
    return packageBeingMigrated;
  }, packageSource);
};
exports.removeDuplicatedDependencies = removeDuplicatedDependencies;