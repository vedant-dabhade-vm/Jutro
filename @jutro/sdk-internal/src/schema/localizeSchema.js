"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyLanguageToSchema = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/objectWithoutProperties"));
var _isArray = _interopRequireDefault(require("lodash/isArray"));
var _isObject = _interopRequireDefault(require("lodash/isObject"));
const _excluded = ["x-gw-localizations"];
const applyLanguageToSchema = (schema, language) => {
  if (!language) {
    return schema;
  }
  const localizedSchema = getLocalisedProperty(language, schema);
  return {
    ...localizedSchema
  };
};
exports.applyLanguageToSchema = applyLanguageToSchema;
const getLocalisedChildElements = (language, children) => children.map(child => (0, _isObject.default)(child) ? getLocalisedProperty(language, child) : child);
const getLocalisedProperty = (language, property) => {
  const localizedValues = property['x-gw-localizations'],
    otherProperties = (0, _objectWithoutProperties2.default)(property, _excluded);
  const localizedProperties = localizedValues ? Object.entries(localizedValues).reduce((acc, _ref) => {
    let _ref2 = (0, _slicedToArray2.default)(_ref, 2),
      key = _ref2[0],
      value = _ref2[1];
    return {
      ...acc,
      [key]: value[language]
    };
  }, {}) : property;
  const children = Object.entries(otherProperties).reduce((acc, _ref3) => {
    let _ref4 = (0, _slicedToArray2.default)(_ref3, 2),
      key = _ref4[0],
      value = _ref4[1];
    if ((0, _isArray.default)(value)) {
      return {
        ...acc,
        [key]: getLocalisedChildElements(language, value)
      };
    }
    if ((0, _isObject.default)(value)) {
      return {
        ...acc,
        [key]: getLocalisedProperty(language, value)
      };
    }
    return acc;
  }, {});
  return {
    ...otherProperties,
    ...localizedProperties,
    ...children
  };
};