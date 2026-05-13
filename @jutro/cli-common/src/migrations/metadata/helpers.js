"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.parseMetadataFromFile = exports.isFileAbleToBeMigrated = exports.getSchemaFile = exports.getFilePathName = exports.getAllSchemaFiles = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _commentJson = require("comment-json");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _isNil = _interopRequireDefault(require("lodash/isNil"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _semver = _interopRequireDefault(require("semver"));
var _cliCommon = require("@jutro/cli-common");
const getFilePathName = file => {
  const splitFilePath = file.replace('./', '').split('/');
  const fileName = splitFilePath.pop().replace(/\.[^/.]+$/, '.json5');
  return "".concat(splitFilePath.join('/'), "/").concat(fileName);
};
exports.getFilePathName = getFilePathName;
const getAllSchemaFiles = schemaFileNamePattern => (0, _glob.sync)(schemaFileNamePattern, {
  ignore: [...(0, _cliCommon.ignorePatterns)().filter(ignorePattern => !/node_modules/.test(ignorePattern)), ...['**/node_modules/!(@jutro)/**']]
});
exports.getAllSchemaFiles = getAllSchemaFiles;
const getSchemaFile = (schemaFiles, filePath) => {
  const pattern = /.*metadata\.schema\.json/;
  const schemaFile = schemaFiles.filter(el => pattern.test(el))[0];
  return schemaFile ? (0, _path.relative)((0, _path.dirname)(filePath), schemaFile) : null;
};
exports.getSchemaFile = getSchemaFile;
const isFileAbleToBeMigrated = (fileMetadata, toVersion) => !!(fileMetadata && ((0, _isNil.default)(fileMetadata.jutro) || _semver.default.valid(fileMetadata.jutro) && _semver.default.lt(fileMetadata.jutro, toVersion) || (fileMetadata === null || fileMetadata === void 0 ? void 0 : fileMetadata.jutro) === toVersion));
exports.isFileAbleToBeMigrated = isFileAbleToBeMigrated;
const parseMetadataFromFile = filePath => {
  try {
    const fileContent = (0, _fsExtra.readFileSync)((0, _path.resolve)(_process.default.cwd(), filePath)).toString();
    return (0, _commentJson.parse)(fileContent);
  } catch (e) {
    (0, _cliCommon.logYellow)("Special parsing required on file: ".concat(filePath));
    return undefined;
  }
};
exports.parseMetadataFromFile = parseMetadataFromFile;