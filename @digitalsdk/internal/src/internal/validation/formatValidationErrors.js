"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.formatValidationErrors = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/objectWithoutProperties"));
var _isEqual = _interopRequireDefault(require("lodash/isEqual"));
const _excluded = ["schemaPath"];
const formatValidationErrors = allErrors => {
  const uniqueErrors = allErrors.reduce((currentUniqueErrors, error) => {
    const schemaPath = error.schemaPath,
      errorWithoutUnreliableSchemaPath = (0, _objectWithoutProperties2.default)(error, _excluded);
    if (!currentUniqueErrors.find(uniqueError => (0, _isEqual.default)(uniqueError, errorWithoutUnreliableSchemaPath))) {
      return [...currentUniqueErrors, errorWithoutUnreliableSchemaPath];
    }
    return currentUniqueErrors;
  }, []);
  return uniqueErrors;
};
exports.formatValidationErrors = formatValidationErrors;