"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.processStrictPaths = exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _flatMap = _interopRequireDefault(require("lodash/flatMap"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _path = require("path");
var _walkSync = _interopRequireDefault(require("walk-sync"));
var _processPaths = require("./processPaths");
const strictPathWarning = path => "Your application contains a path which is not valid: ".concat(path);
const normalizePath = path => path.split(_path.sep).join(_path.posix.sep);
const collectPaths = (item, parentPath, paths) => {
  const _item$children = item.children,
    children = _item$children === void 0 ? [] : _item$children,
    _item$path = item.path,
    path = _item$path === void 0 ? '' : _item$path;
  const fullPath = (0, _processPaths.regexExtensionCheck)(normalizePath((0, _path.join)(parentPath, path)));
  return [...paths, fullPath, ...(0, _flatMap.default)(children, child => collectPaths(child, fullPath, paths))];
};
const processStrictPaths = (item, path) => {
  const children = item.children,
    ignored = item.ignored,
    shouldMatchDirectories = item.shouldMatchDirectories;
  const allPaths = (0, _fsExtra.existsSync)(path) && (0, _walkSync.default)(path, {
    includeBasePath: true,
    ignore: ignored,
    directories: shouldMatchDirectories
  }) || [];
  const childPaths = (0, _flatMap.default)(children, child => collectPaths(child, path, []));
  const nonValidPaths = allPaths.filter(additionalPath => !childPaths.some(child => child.startsWith(additionalPath)));
  const hasNonValidPaths = !(0, _isEmpty.default)(nonValidPaths);
  if (hasNonValidPaths) {
    return nonValidPaths.map(strictPathWarning);
  }
  return [];
};
exports.processStrictPaths = processStrictPaths;
const processStrict = (item, applicationPath, parentPath) => {
  const path = item.path;
  const fullPath = (0, _path.join)(parentPath, path);
  const completeApplicationPath = (0, _path.resolve)(applicationPath, fullPath);
  return processStrictPaths(item, completeApplicationPath);
};
var _default = exports.default = processStrict;