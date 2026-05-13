"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.embedClientConfig = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/objectWithoutProperties"));
var _get = _interopRequireDefault(require("lodash/get"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _isPlainObject = _interopRequireDefault(require("lodash/isPlainObject"));
var _merge = _interopRequireDefault(require("lodash/merge"));
var _set = _interopRequireDefault(require("lodash/set"));
var _uniq = _interopRequireDefault(require("lodash/uniq"));
const _excluded = ["transformFromNodeModules", "transformIgnorePatterns"];
const embedClientConfig = (clientConfig, initialConfig) => {
  if (!clientConfig) {
    return initialConfig;
  }
  if (typeof clientConfig === 'function') {
    return clientConfig(initialConfig);
  }
  const transformFromNodeModules = clientConfig.transformFromNodeModules,
    transformIgnorePatterns = clientConfig.transformIgnorePatterns,
    overrideConfig = (0, _objectWithoutProperties2.default)(clientConfig, _excluded);
  const packagesForTransformation = Array.isArray(transformFromNodeModules) ? transformFromNodeModules : [transformFromNodeModules].filter(Boolean);
  if (!(0, _isEmpty.default)(packagesForTransformation)) {
    initialConfig.transformIgnorePatterns = ["node_modules/(?!(".concat([...packagesForTransformation, '@jutro'].join('|'), "))"), ...(transformIgnorePatterns || [])];
  }
  Object.keys(overrideConfig).forEach(key => {
    const value = (0, _get.default)(initialConfig, key);
    if (Array.isArray(overrideConfig[key])) {
      (0, _set.default)(initialConfig, key, (0, _uniq.default)((value || []).concat(overrideConfig[key])));
    } else if ((0, _isPlainObject.default)(value)) {
      (0, _merge.default)(value, overrideConfig[key]);
    } else {
      (0, _set.default)(initialConfig, key, overrideConfig[key]);
    }
  });
  return initialConfig;
};
exports.embedClientConfig = embedClientConfig;