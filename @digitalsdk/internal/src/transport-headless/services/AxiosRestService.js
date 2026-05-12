"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AxiosRestService = void 0;
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _axios = _interopRequireDefault(require("axios"));
var _uuid = require("uuid");
var _AnonymousTokenResponseHandler = require("../handlers/AnonymousTokenResponseHandler");
var _OnAuthHandler = require("../handlers/OnAuthHandler");
var _types = require("../types");
var _utils = require("../utils");
var _AnonymousTokenStorage = _interopRequireDefault(require("./AnonymousTokenStorage"));
let AxiosRestService = exports.AxiosRestService = (0, _createClass2.default)(function AxiosRestService(auth, interceptorUrls) {
  let enableStickySession = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  (0, _classCallCheck2.default)(this, AxiosRestService);
  (0, _defineProperty2.default)(this, "_restService", void 0);
  (0, _defineProperty2.default)(this, "anonymousTokenStorage", void 0);
  (0, _defineProperty2.default)(this, "axiosInterceptors", void 0);
  (0, _defineProperty2.default)(this, "get", async (url, optionOverrides) => {
    try {
      const axiosResponse = await this._restService.get(url, optionOverrides);
      return axiosResponse.data;
    } catch (error) {
      throw (0, _utils.handleAxiosError)(error);
    }
  });
  (0, _defineProperty2.default)(this, "post", async (url, payload, optionOverrides) => {
    try {
      const axiosResponse = await this._restService.post(url, payload, optionOverrides);
      if (!axiosResponse.data && axiosResponse.status === 204) {
        return Promise.resolve(true);
      }
      return axiosResponse.data;
    } catch (error) {
      throw (0, _utils.handleAxiosError)(error);
    }
  });
  (0, _defineProperty2.default)(this, "put", async (url, payload, optionOverrides) => {
    try {
      const axiosResponse = await this._restService.put(url, payload, optionOverrides);
      if (!axiosResponse.data && axiosResponse.status === 204) {
        return Promise.resolve(true);
      }
      return axiosResponse.data;
    } catch (error) {
      throw (0, _utils.handleAxiosError)(error);
    }
  });
  (0, _defineProperty2.default)(this, "patch", async (url, payload, optionOverrides) => {
    try {
      const axiosResponse = await this._restService.patch(url, payload, optionOverrides);
      return axiosResponse.data;
    } catch (error) {
      throw (0, _utils.handleAxiosError)(error);
    }
  });
  (0, _defineProperty2.default)(this, "delete", async (url, optionOverrides) => {
    try {
      await this._restService.delete(url, optionOverrides);
      return Promise.resolve(true);
    } catch (error) {
      throw (0, _utils.handleAxiosError)(error);
    }
  });
  const version = "10.10.10";
  const authType = auth.authType,
    basicUsername = auth.basicUsername,
    basicPassword = auth.basicPassword,
    getAccessToken = auth.getAccessToken;
  this._restService = _axios.default.create();
  this.axiosInterceptors = this._restService.interceptors;
  if (enableStickySession) {
    const X_GWRE_SESSION = (0, _uuid.v4)();
    this.axiosInterceptors.request.use(async config => {
      const X_Correlation_ID = (0, _uuid.v4)();
      if ((0, _utils.doApplyInterceptor)(interceptorUrls, config.url)) {
        return (0, _utils.fastConfigMerge)({
          headers: {
            'x-gwre-session': X_GWRE_SESSION,
            'x-correlation-id': X_Correlation_ID
          }
        }, config);
      }
      return config;
    });
  }
  this.axiosInterceptors.request.use(async config => {
    if ((0, _utils.doApplyInterceptor)(interceptorUrls, config.url)) {
      return (0, _utils.fastConfigMerge)((0, _utils.generateSdkVersionHeaderConfig)(version), config);
    }
    return config;
  });
  if (authType === _types.AuthType.Basic) {
    if (!basicUsername || !basicPassword) {
      throw new Error('Username and password is required with `AuthType.Basic`.');
    }
    this.axiosInterceptors.request.use(async config => {
      if ((0, _utils.doApplyInterceptor)(interceptorUrls, config.url)) {
        return (0, _utils.fastConfigMerge)((0, _utils.generateBasicAuthenticationConfig)(basicUsername, basicPassword), config);
      }
      return config;
    });
  }
  if (authType === _types.AuthType.Anonymous) {
    this.anonymousTokenStorage = new _AnonymousTokenStorage.default();
    this.axiosInterceptors.response.use(response => {
      (0, _AnonymousTokenResponseHandler.createAnonymousTokenResponseHandler)(this.anonymousTokenStorage)(response);
      return response;
    });
  }
  if (authType === _types.AuthType.JWT) {
    if (!getAccessToken) {
      throw new Error('`getAccessToken` callback is required with `AuthType.JWT`.');
    }
    this.axiosInterceptors.request.use(async config => {
      if ((0, _utils.doApplyInterceptor)(interceptorUrls, config.url)) {
        return (0, _utils.fastConfigMerge)({
          ...(await (0, _OnAuthHandler.createOnAuthHandler)(getAccessToken)())
        }, config);
      }
      return config;
    });
  }
});