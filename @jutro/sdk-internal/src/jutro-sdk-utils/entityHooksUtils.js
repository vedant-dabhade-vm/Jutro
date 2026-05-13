"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isRequired = exports.isReadOnly = exports.isDisabled = exports.getTitle = exports.getTermErrors = exports.getScheduledItemPropertyErrors = exports.getMinLength = exports.getMaxLength = exports.getLabel = exports.getFieldErrors = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
const isRequired = (rootSchema, propertyKey) => [...((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-requiredForBind']) || []), ...((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-requiredForCreate']) || []), ...((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-requiredForIssue']) || []), ...((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-requiredForQuote']) || []), ...((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-requiredForValidation']) || [])].includes(propertyKey);
exports.isRequired = isRequired;
const getLabel = fieldSchema => fieldSchema === null || fieldSchema === void 0 ? void 0 : fieldSchema.title;
exports.getLabel = getLabel;
const getTitle = fieldSchema => fieldSchema === null || fieldSchema === void 0 ? void 0 : fieldSchema.description;
exports.getTitle = getTitle;
const getMaxLength = fieldSchema => fieldSchema === null || fieldSchema === void 0 ? void 0 : fieldSchema.maxLength;
exports.getMaxLength = getMaxLength;
const getMinLength = fieldSchema => fieldSchema === null || fieldSchema === void 0 ? void 0 : fieldSchema.minLength;
exports.getMinLength = getMinLength;
const isReadOnly = fieldSchema => Boolean(fieldSchema === null || fieldSchema === void 0 ? void 0 : fieldSchema.readOnly);
exports.isReadOnly = isReadOnly;
const isDisabled = (rootSchema, propertyKey) => ((rootSchema === null || rootSchema === void 0 ? void 0 : rootSchema['x-gw-forbidden']) || []).includes(propertyKey);
exports.isDisabled = isDisabled;
const getFieldErrors = function (fieldName) {
  let errors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
  return errors.filter(error => {
    var _error$params, _error$params2;
    return error.instancePath === "/".concat(fieldName) || ((_error$params = error.params) === null || _error$params === void 0 ? void 0 : _error$params.forbiddenProperty) === fieldName || ((_error$params2 = error.params) === null || _error$params2 === void 0 ? void 0 : _error$params2.missingProperty) === fieldName;
  });
};
exports.getFieldErrors = getFieldErrors;
const getTermErrors = function (valuePropertyField, termName) {
  let errors = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  return errors.filter(error => {
    var _error$params3, _error$params4;
    return error.instancePath === "/terms/".concat(termName, "/").concat(valuePropertyField) || ((_error$params3 = error.params) === null || _error$params3 === void 0 ? void 0 : _error$params3.forbiddenProperty) === termName || ((_error$params4 = error.params) === null || _error$params4 === void 0 ? void 0 : _error$params4.missingProperty) === termName;
  });
};
exports.getTermErrors = getTermErrors;
const getScheduledItemPropertyErrors = function (valuePropertyField, propertyName) {
  let errors = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  return errors.filter(error => {
    var _error$params5, _error$params6;
    return error.instancePath === "/properties/".concat(propertyName, "/").concat(valuePropertyField) || ((_error$params5 = error.params) === null || _error$params5 === void 0 ? void 0 : _error$params5.forbiddenProperty) === propertyName || ((_error$params6 = error.params) === null || _error$params6 === void 0 ? void 0 : _error$params6.missingProperty) === propertyName;
  });
};
exports.getScheduledItemPropertyErrors = getScheduledItemPropertyErrors;