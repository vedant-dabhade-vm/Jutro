"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.doApplyInterceptor = void 0;
exports.fastConfigMerge = fastConfigMerge;
exports.handleAxiosError = exports.generateSdkVersionHeaderConfig = exports.generateBasicAuthenticationConfig = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/web.url.to-json.js");
var _axios = _interopRequireDefault(require("axios"));
function fastConfigMerge() {
  let headers = {};
  let mergedConfig = {};
  for (var _len = arguments.length, configs = new Array(_len), _key = 0; _key < _len; _key++) {
    configs[_key] = arguments[_key];
  }
  for (const config of configs) {
    if (config) {
      headers = {
        ...headers,
        ...config.headers
      };
      mergedConfig = {
        ...mergedConfig,
        ...config
      };
    }
  }
  return {
    ...mergedConfig,
    headers
  };
}
const generateBasicAuthenticationConfig = (username, password) => {
  const encoded = Buffer.from("".concat(username || '', ":").concat(password || '')).toString('base64');
  return {
    headers: {
      Authorization: "Basic ".concat(encoded)
    }
  };
};
exports.generateBasicAuthenticationConfig = generateBasicAuthenticationConfig;
const generateSdkVersionHeaderConfig = sdkVersion => ({
  headers: {
    'gw-jutro-sdk-version': sdkVersion
  }
});
exports.generateSdkVersionHeaderConfig = generateSdkVersionHeaderConfig;
const handleAxiosError = error => {
  if (_axios.default.isAxiosError(error) && error.response) {
    return {
      ...error.response.data,
      status: error.response.status
    };
  }
  if (_axios.default.isAxiosError(error) && error.toJSON) {
    return error.toJSON();
  }
  return error;
};
exports.handleAxiosError = handleAxiosError;
const doApplyInterceptor = (interceptorUrls, url) => interceptorUrls.some(interceptorUrl => interceptorUrl && interceptorUrl.length > 0 && (url === null || url === void 0 ? void 0 : url.startsWith(interceptorUrl)));
exports.doApplyInterceptor = doApplyInterceptor;