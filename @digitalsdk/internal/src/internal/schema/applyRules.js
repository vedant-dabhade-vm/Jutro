"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyRules = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/objectWithoutProperties"));
var _jsonLogicJs = _interopRequireDefault(require("json-logic-js"));
var _get = _interopRequireDefault(require("lodash/get"));
var _isArray = _interopRequireDefault(require("lodash/isArray"));
var _mergeWith = _interopRequireDefault(require("lodash/mergeWith"));
var _union = _interopRequireDefault(require("lodash/union"));
var _pathUtil = require("./pathUtil");
const _excluded = ["definitions"],
  _excluded2 = ["x-gw-rules"];
const applyRules = _ref => {
  let schema = _ref.schema,
    data = _ref.data,
    jobState = _ref.jobState,
    pathToData = _ref.pathToData,
    referencedSchemasWithRules = _ref.referencedSchemasWithRules;
  const definitions = schema.definitions,
    schemaWithoutRulesApplied = (0, _objectWithoutProperties2.default)(schema, _excluded);
  const referencePaths = (referencedSchemasWithRules !== null && referencedSchemasWithRules !== void 0 ? referencedSchemasWithRules : []).reduce((acc, referencedSchema) => ({
    ...acc,
    [referencedSchema]: []
  }), {});
  const dataForVarRules = data !== null && data !== void 0 ? data : getDataForVarRules(jobState, pathToData);
  const newSchema = traverseSchemaAndApplyRules({
    schema: schemaWithoutRulesApplied,
    data: dataForVarRules,
    jobState,
    pathToData,
    referencePaths
  });
  const newDefinitions = Object.keys(referencePaths).reduce((acc, referencedSchemaName) => {
    const dataPaths = referencePaths[referencedSchemaName];
    if (dataPaths.length > 1) {
      throw Error('only implemented this for one referenced schema');
    }
    if (dataPaths.length === 0) {
      return acc;
    }
    const dataPath = dataPaths[0];
    const dataAtPath = (0, _get.default)(dataForVarRules, dataPath);
    if (!dataAtPath) {
      return acc;
    }
    const newReferencedSchema = traverseSchemaAndApplyRules({
      schema: definitions === null || definitions === void 0 ? void 0 : definitions[referencedSchemaName],
      data: dataAtPath,
      jobState,
      pathToData,
      referencePaths: {}
    });
    return {
      ...acc,
      [referencedSchemaName]: newReferencedSchema
    };
  }, {});
  return {
    ...newSchema,
    ...(definitions ? {
      definitions: {
        ...definitions,
        ...newDefinitions
      }
    } : null)
  };
};
exports.applyRules = applyRules;
const traverseSchemaAndApplyRules = _ref2 => {
  let schema = _ref2.schema,
    data = _ref2.data,
    jobState = _ref2.jobState,
    pathToData = _ref2.pathToData,
    referencePaths = _ref2.referencePaths,
    currentDataPath = _ref2.currentDataPath;
  const rules = schema['x-gw-rules'],
    rest = (0, _objectWithoutProperties2.default)(schema, _excluded2);
  if (rest.$ref && referencePaths) {
    const ref = rest.$ref.replace('#/definitions/', '');
    if (referencePaths[ref] !== undefined) {
      referencePaths[ref] = [...referencePaths[ref], currentDataPath !== null && currentDataPath !== void 0 ? currentDataPath : ''];
    }
  }
  const schemaWithRulesApplied = rules ? applyJsonLogicToSchema({
    rules,
    data,
    schema: rest,
    pathToData,
    jobState
  }) : rest;
  if (schemaWithRulesApplied.properties) {
    const newProperties = applyRulesToProperties({
      subProperties: schemaWithRulesApplied.properties,
      data,
      jobState,
      pathToData,
      referencePaths,
      currentDataPath
    });
    return {
      ...schemaWithRulesApplied,
      properties: newProperties
    };
  }
  return schemaWithRulesApplied;
};
const getDataForVarRules = (jobState, pathToData) => pathToData && jobState ? (0, _get.default)(jobState, pathToData) : undefined;
const applyRulesToProperties = _ref3 => {
  let subProperties = _ref3.subProperties,
    data = _ref3.data,
    jobState = _ref3.jobState,
    pathToData = _ref3.pathToData,
    referencePaths = _ref3.referencePaths,
    currentDataPath = _ref3.currentDataPath;
  const properties = Object.keys(subProperties).reduce((newProperties, propertyKey) => {
    const newProperty = traverseSchemaAndApplyRules({
      schema: subProperties[propertyKey],
      data,
      pathToData,
      jobState,
      referencePaths,
      currentDataPath: currentDataPath ? "".concat(currentDataPath, ".").concat(propertyKey) : propertyKey
    });
    return {
      ...newProperties,
      [propertyKey]: newProperty
    };
  }, {});
  return properties;
};
const applyJsonLogicToSchema = _ref4 => {
  let rules = _ref4.rules,
    schema = _ref4.schema,
    data = _ref4.data,
    pathToData = _ref4.pathToData,
    jobState = _ref4.jobState;
  const newProperties = applyJsonLogic({
    rules,
    data,
    pathToData,
    jobState
  });
  return (0, _mergeWith.default)(schema, newProperties, customMerge);
};
const applyJsonLogic = _ref5 => {
  let rules = _ref5.rules,
    data = _ref5.data,
    pathToData = _ref5.pathToData,
    jobState = _ref5.jobState;
  _jsonLogicJs.default.add_operation('uri', uri => {
    if (jobState) {
      const newPath = (0, _pathUtil.convertUrlToLodashPath)(uri, pathToData);
      return newPath ? (0, _get.default)(jobState, newPath) : undefined;
    }
    return undefined;
  });
  const newProperties = rules.reduce((properties, rule) => {
    const additionalPropertiesFromRule = _jsonLogicJs.default.apply(rule.jsonLogic, data);
    return (0, _mergeWith.default)(properties, additionalPropertiesFromRule, customMerge);
  }, {});
  return newProperties;
};
const customMerge = (objValue, srcValue) => {
  if ((0, _isArray.default)(objValue) && (0, _isArray.default)(srcValue)) {
    return (0, _union.default)(objValue, srcValue);
  }
  return undefined;
};