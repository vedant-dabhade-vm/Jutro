"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.dynamicKeywords = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
const getErrorInfoForRequired = keyword => (keywordValue, DataValue, instancePath) => {
  let errors = [];
  keywordValue.forEach(field => {
    if (DataValue && DataValue[field] === undefined) {
      errors = [...errors, {
        instancePath,
        keyword,
        message: "must have required property '".concat(field, "'"),
        params: {
          missingProperty: field
        }
      }];
    }
  });
  return errors;
};
function isTypeListOption(forbiddenOption) {
  return forbiddenOption.code !== undefined;
}
const dynamicKeywords = exports.dynamicKeywords = {
  'x-gw-minimum': (keywordValue, DataValue, instancePath, format) => {
    const minError = {
      instancePath,
      message: "must be >= '".concat(keywordValue, "'"),
      keyword: 'x-gw-minimum',
      params: {
        comparison: '>=',
        limit: keywordValue
      }
    };
    if (typeof DataValue === 'string') {
      if (format === 'gw-bigdecimal') {
        if (!Number.isNaN(Number(DataValue)) && Number(DataValue) < Number(keywordValue) || Number.isNaN(Number(DataValue))) {
          return [minError];
        }
      } else if (format === 'date-time') {
        if (Number.isNaN(Date.parse(DataValue)) || Date.parse(DataValue) < Date.parse(keywordValue)) {
          return [minError];
        }
      }
    }
    return [];
  },
  'x-gw-maximum': (keywordValue, DataValue, instancePath, format) => {
    const maxError = {
      instancePath,
      message: "must be <= '".concat(keywordValue, "'"),
      keyword: 'x-gw-maximum',
      params: {
        comparison: '<=',
        limit: keywordValue
      }
    };
    if (typeof DataValue === 'string') {
      if (format === 'gw-bigdecimal') {
        if (!Number.isNaN(Number(DataValue)) && Number(DataValue) > Number(keywordValue) || Number.isNaN(Number(DataValue))) {
          return [maxError];
        }
      } else if (format === 'date-time') {
        if (Number.isNaN(Date.parse(DataValue)) || Date.parse(DataValue) > Date.parse(keywordValue)) {
          return [maxError];
        }
      }
    }
    return [];
  },
  minimum: (keywordValue, DataValue, instancePath) => {
    if (typeof DataValue === 'number' && DataValue < keywordValue) {
      return [{
        instancePath,
        message: "must be >= ".concat(keywordValue),
        keyword: 'minimum',
        params: {
          comparison: '>=',
          limit: keywordValue
        }
      }];
    }
    return [];
  },
  maximum: (keywordValue, DataValue, instancePath) => {
    if (typeof DataValue === 'number' && DataValue > keywordValue) {
      return [{
        instancePath,
        message: "must be <= ".concat(keywordValue),
        keyword: 'maximum',
        params: {
          comparison: '<=',
          limit: keywordValue
        }
      }];
    }
    return [];
  },
  required: getErrorInfoForRequired('required'),
  'x-gw-requiredForBind': getErrorInfoForRequired('x-gw-requiredForBind'),
  'x-gw-requiredForCreate': getErrorInfoForRequired('x-gw-requiredForCreate'),
  'x-gw-requiredForIssue': getErrorInfoForRequired('x-gw-requiredForIssue'),
  'x-gw-requiredForQuote': getErrorInfoForRequired('x-gw-requiredForQuote'),
  'x-gw-requiredForValidation': getErrorInfoForRequired('x-gw-requiredForValidation'),
  'x-gw-forbidden': (keywordValue, DataValue, instancePath) => {
    let errors = [];
    keywordValue.forEach(forbiddenField => {
      if (isTypeListOption(forbiddenField) && DataValue && DataValue.code === forbiddenField.code) {
        errors = [...errors, {
          instancePath,
          keyword: 'x-gw-forbidden',
          message: "must NOT have forbidden property '".concat(forbiddenField.code, "'"),
          params: {
            forbiddenProperty: forbiddenField.code
          }
        }];
      } else if (DataValue && DataValue[forbiddenField] !== undefined) {
        errors = [...errors, {
          instancePath,
          keyword: 'x-gw-forbidden',
          message: "must NOT have forbidden property '".concat(forbiddenField, "'"),
          params: {
            forbiddenProperty: forbiddenField
          }
        }];
      }
    });
    return errors;
  }
};