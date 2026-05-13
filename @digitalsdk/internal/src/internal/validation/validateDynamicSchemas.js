"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateDynamicSchemas = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/es.string.replace.js");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _get = _interopRequireDefault(require("lodash/get"));
var _dynamicKeywords = require("./dynamicKeywords");
const supportedKeywords = Object.keys(_dynamicKeywords.dynamicKeywords);
const validateDynamicSchemas = function (data, schema) {
  let referencedSchemasWithRules = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  const definitionsWithRules = referencedSchemasWithRules.reduce((acc, referenceName) => {
    var _schema$definitions;
    const definition = schema === null || schema === void 0 ? void 0 : (_schema$definitions = schema.definitions) === null || _schema$definitions === void 0 ? void 0 : _schema$definitions[referenceName];
    return {
      ...acc,
      ...(definition ? {
        [referenceName]: definition
      } : null)
    };
  }, {});
  const dynamicSubSchemas = getDynamicKeywords({
    schema,
    definitions: definitionsWithRules
  });
  const errors = dynamicSubSchemas.reduce((errorsAcc, _ref) => {
    let dataPath = _ref.dataPath,
      schemaKeywords = _ref.keywords,
      instancePath = _ref.instancePath,
      format = _ref.format;
    const keywordErrors = schemaKeywords.reduce((keywordErrorsAcc, _ref2) => {
      let _ref3 = (0, _slicedToArray2.default)(_ref2, 2),
        keywordName = _ref3[0],
        keywordValue = _ref3[1];
      const valueAtPath = dataPath === '' ? data : (0, _get.default)(data, dataPath);
      const validationFunction = _dynamicKeywords.dynamicKeywords[keywordName];
      if (validationFunction && valueAtPath !== undefined) {
        const currentKeywordErrors = validationFunction(keywordValue, valueAtPath, instancePath, format);
        return [...keywordErrorsAcc, ...currentKeywordErrors];
      }
      return [...keywordErrorsAcc];
    }, []);
    return [...errorsAcc, ...keywordErrors];
  }, []);
  return {
    isValid: errors.length === 0,
    errors
  };
};
exports.validateDynamicSchemas = validateDynamicSchemas;
const schemaFrom$Ref = _ref4 => {
  let schema = _ref4.schema,
    definitions = _ref4.definitions;
  const referenceName = schema.$ref ? schema.$ref.replace('#/definitions/', '') : undefined;
  return definitions && referenceName ? definitions[referenceName] : undefined;
};
const getDynamicKeywords = _ref5 => {
  var _currentSchema$proper;
  let schema = _ref5.schema,
    definitions = _ref5.definitions,
    _ref5$dataPath = _ref5.dataPath,
    dataPath = _ref5$dataPath === void 0 ? '' : _ref5$dataPath,
    _ref5$instancePath = _ref5.instancePath,
    instancePath = _ref5$instancePath === void 0 ? '' : _ref5$instancePath;
  const schemaFromRef = schemaFrom$Ref({
    schema,
    definitions
  });
  const currentSchema = schemaFromRef !== null && schemaFromRef !== void 0 ? schemaFromRef : schema;
  const processed = currentSchema['x-gw-dynamicPropertiesMarker'] ? getSupportedKeywordValues(currentSchema, {
    dataPath,
    instancePath
  }) : [];
  return Object.entries((_currentSchema$proper = currentSchema.properties) !== null && _currentSchema$proper !== void 0 ? _currentSchema$proper : {}).reduce((acc, _ref6) => {
    let _ref7 = (0, _slicedToArray2.default)(_ref6, 2),
      propName = _ref7[0],
      propValue = _ref7[1];
    return [...acc, ...getDynamicKeywords({
      schema: propValue,
      definitions,
      dataPath: "".concat(dataPath).concat(dataPath ? '.' : '').concat(propName),
      instancePath: "".concat(instancePath, "/").concat(propName)
    })];
  }, processed);
};
const getSupportedKeywordValues = (schema, _ref8) => {
  let dataPath = _ref8.dataPath,
    instancePath = _ref8.instancePath;
  const keywords = Object.entries(schema).filter(_ref9 => {
    let _ref10 = (0, _slicedToArray2.default)(_ref9, 1),
      keyWord = _ref10[0];
    return supportedKeywords.includes(keyWord);
  });
  return [{
    dataPath,
    instancePath,
    keywords,
    format: schema.format
  }];
};