"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.compareFiles = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _fsExtra = require("fs-extra");
var _isEqual = _interopRequireDefault(require("lodash/isEqual"));
var _cliCommon = require("@jutro/cli-common");
const compareFiles = _ref => {
  let generatedTranslationPath = _ref.generatedTranslationPath,
    committedTranslationPath = _ref.committedTranslationPath;
  const committedTranslation = JSON.parse((0, _fsExtra.readFileSync)(committedTranslationPath, {
    encoding: 'utf8'
  }));
  const generatedTranslation = JSON.parse((0, _fsExtra.readFileSync)(generatedTranslationPath, {
    encoding: 'utf8'
  }));
  if ((0, _isEqual.default)(committedTranslation, generatedTranslation)) {
    (0, _cliCommon.logSuccess)('✓ All messages are up to date.');
    return true;
  }
  const validationStatus = {
    isValid: true,
    hasWarnings: false
  };
  for (const _ref2 of Object.entries(committedTranslation)) {
    var _ref3 = (0, _slicedToArray2.default)(_ref2, 2);
    const key = _ref3[0];
    const value = _ref3[1];
    if (key in generatedTranslation && !(0, _isEqual.default)(value, generatedTranslation[key])) {
      (0, _cliCommon.logYellow)("(\u2260 value mismatch) ".concat(key, ": (Actual: ").concat(value, ", Expected:").concat(generatedTranslation[key], ")"));
      validationStatus.hasWarnings = true;
    }
  }
  for (const _ref4 of Object.entries(committedTranslation)) {
    var _ref5 = (0, _slicedToArray2.default)(_ref4, 2);
    const key = _ref5[0];
    const value = _ref5[1];
    if (!(key in generatedTranslation)) {
      (0, _cliCommon.logRed)("(+ additional translation) ".concat(key, ": ").concat(value));
      validationStatus.isValid = false;
    }
  }
  for (const _ref6 of Object.entries(generatedTranslation)) {
    var _ref7 = (0, _slicedToArray2.default)(_ref6, 2);
    const key = _ref7[0];
    const value = _ref7[1];
    if (!(key in committedTranslation)) {
      (0, _cliCommon.logRed)("(- missing translation) ".concat(key, ": ").concat(value));
      validationStatus.isValid = false;
    }
  }
  if (validationStatus.isValid && validationStatus.hasWarnings) {
    (0, _cliCommon.logWarn)('✓ Validation finished with warnings. Please find details above.');
  }
  return validationStatus.isValid;
};
exports.compareFiles = compareFiles;