"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.pseudolizeFileContent = pseudolizeFileContent;
var _fsExtra = require("fs-extra");
var _isString = _interopRequireDefault(require("lodash/isString"));
var _cliCommon = require("@jutro/cli-common");
var _typesCli = require("@jutro/types-cli");
var _expanderHasher = require("./expanderHasher");
var _sherlockHasher = require("./sherlockHasher");
function isSherlockType(pseudoType) {
  return pseudoType === _typesCli.PseudoTypesEnum.Sherlock || pseudoType === _typesCli.PseudoTypesEnum.Both;
}
function isExpansionType(pseudoType) {
  return pseudoType === _typesCli.PseudoTypesEnum.Expansion || pseudoType === _typesCli.PseudoTypesEnum.Both;
}
function pseudolizeValue(key, value, pseudoType) {
  const sherlockChunk = isSherlockType(pseudoType) ? "".concat((0, _sherlockHasher.sherlockHasher)(key, value), "_") : '';
  const expansionChunk = isExpansionType(pseudoType) ? (0, _expanderHasher.expanderHasher)(value) : value;
  return "".concat(value.startsWith('/') ? '/' : '', "[").concat(sherlockChunk).concat(expansionChunk, "]");
}
function convertFileContentToPseudo(parsedFileJson, pseudoType) {
  return Object.keys(parsedFileJson).reduce((acc, key) => {
    const value = parsedFileJson[key];
    if ((0, _isString.default)(value)) {
      return {
        ...acc,
        [key]: pseudolizeValue(key, value, pseudoType)
      };
    }
    return {
      ...acc,
      [key]: convertFileContentToPseudo(value, pseudoType)
    };
  }, {});
}
function pseudolizeFileContent(filePath, pseudoType, outputFilePath) {
  const parsedFileContent = (0, _fsExtra.readJSONSync)(filePath);
  (0, _cliCommon.logGreen)("Starting pseudo translation (pseudoType: ".concat(pseudoType, ") from ").concat(filePath));
  const pseudoContent = convertFileContentToPseudo(parsedFileContent, pseudoType);
  (0, _fsExtra.outputJsonSync)(outputFilePath, pseudoContent, {
    spaces: 2
  });
  (0, _cliCommon.logSuccess)("Generated pseudo translations to file: ".concat(outputFilePath));
}