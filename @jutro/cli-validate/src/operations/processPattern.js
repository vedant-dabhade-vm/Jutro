"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _glob = require("glob");
var _flatMap = _interopRequireDefault(require("lodash/flatMap"));
var _flatten = _interopRequireDefault(require("lodash/flatten"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
var _processPaths = _interopRequireDefault(require("./processPaths"));
var _processStrict = require("./processStrict");
const processPattern = (item, applicationPath, parentPath) => {
  const pattern = item.pattern,
    strict = item.strict,
    children = item.children;
  const patternPath = (0, _path.resolve)(applicationPath, parentPath, pattern);
  const files = (0, _glob.sync)(patternPath, {
    matchBase: true
  });
  if ((0, _isEmpty.default)(files)) {
    (0, _cliCommon.logYellow)("No matches found for pattern: ".concat(pattern));
    return [];
  }
  return (0, _flatten.default)((0, _flatMap.default)(files, file => {
    if (strict) {
      const filePath = (0, _path.resolve)(applicationPath, parentPath, file);
      const errors = (0, _processStrict.processStrictPaths)(item, filePath);
      if (!(0, _isEmpty.default)(errors)) {
        return errors;
      }
    }
    return children.map(child => (0, _processPaths.default)(child, file, applicationPath));
  }));
};
var _default = exports.default = processPattern;