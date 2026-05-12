"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.regexExtensionCheck = exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fs = require("fs");
var _flatten = _interopRequireDefault(require("lodash/flatten"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _processPattern = _interopRequireDefault(require("./processPattern"));
var _processStrict = _interopRequireDefault(require("./processStrict"));
const defaultPathWarning = path => "Your application is missing the path ".concat(path);
const regexExtensionCheck = path => {
  var _path$match;
  const regExpBetweenParentheses = /\.{([^)]+)\}/;
  const fileExtensions = (_path$match = path.match(regExpBetweenParentheses)) === null || _path$match === void 0 ? void 0 : _path$match[1].split(',').filter(ext => ext.trim());
  if (fileExtensions) {
    let foundPath = '';
    const _parse = (0, _path.parse)(path),
      dir = _parse.dir,
      name = _parse.name;
    const pathWithoutExtension = (0, _path.join)(dir, name);
    fileExtensions.forEach(ext => {
      const fullPath = "".concat(pathWithoutExtension, ".").concat(ext);
      if ((0, _fs.existsSync)(fullPath)) {
        foundPath = fullPath;
      }
    });
    return foundPath || path;
  }
  return path;
};
exports.regexExtensionCheck = regexExtensionCheck;
const processChildrenPaths = (path, children, applicationPath, parentPath) => {
  const fullPath = (0, _path.join)(parentPath, path);
  const errorsInChildren = children && (0, _flatten.default)(children.map(child => processPaths(child, fullPath, applicationPath))) || [];
  return errorsInChildren;
};
const processPaths = function (item) {
  let parentPath = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  let applicationPath = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : _process.default.cwd();
  const _item$path = item.path,
    path = _item$path === void 0 ? '' : _item$path,
    message = item.message,
    pattern = item.pattern,
    strict = item.strict,
    children = item.children;
  if (pattern) {
    return (0, _processPattern.default)(item, applicationPath, parentPath);
  }
  if (strict) {
    return (0, _processStrict.default)(item, applicationPath, parentPath);
  }
  const fullPath = (0, _path.join)(parentPath, path);
  const childrenErrors = processChildrenPaths(path, children, applicationPath, parentPath);
  const pathMessage = message || defaultPathWarning(fullPath);
  const isPathResolved = (0, _fs.existsSync)(regexExtensionCheck((0, _path.resolve)(applicationPath, fullPath)));
  const errorsToReturn = isPathResolved ? childrenErrors : [pathMessage, ...childrenErrors];
  return errorsToReturn;
};
var _default = exports.default = processPaths;