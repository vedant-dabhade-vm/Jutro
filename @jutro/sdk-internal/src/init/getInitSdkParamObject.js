"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getInitSdkParamObject = void 0;
var _internal = require("@digitalsdk/internal");
var _config = require("@jutro/config");
const getInitSdkParamObject = _ref => {
  var _initSdkParamObjectJu, _initSdkParamObjectJu2;
  let backendTarget = _ref.backendTarget,
    initSdkParamObjectJutro = _ref.initSdkParamObjectJutro;
  return {
    auth: (_initSdkParamObjectJu = initSdkParamObjectJutro === null || initSdkParamObjectJutro === void 0 ? void 0 : initSdkParamObjectJutro.auth) !== null && _initSdkParamObjectJu !== void 0 ? _initSdkParamObjectJu : getAuthFromJutroApp(),
    backendUrl: (_initSdkParamObjectJu2 = initSdkParamObjectJutro === null || initSdkParamObjectJutro === void 0 ? void 0 : initSdkParamObjectJutro.backendUrl) !== null && _initSdkParamObjectJu2 !== void 0 ? _initSdkParamObjectJu2 : getBackendUrlFromJutroApp(backendTarget),
    enableStickySession: (initSdkParamObjectJutro === null || initSdkParamObjectJutro === void 0 ? void 0 : initSdkParamObjectJutro.enableStickySession) !== undefined ? initSdkParamObjectJutro === null || initSdkParamObjectJutro === void 0 ? void 0 : initSdkParamObjectJutro.enableStickySession : getEnableStickySessionFromJutroApp()
  };
};
exports.getInitSdkParamObject = getInitSdkParamObject;
const getEnableStickySessionFromJutroApp = () => {
  const enableStickySessionEnvValue = (0, _config.getConfigValue)('JUTRO_ENABLE_STICKY_SESSION');
  return enableStickySessionEnvValue === undefined ? true : enableStickySessionEnvValue;
};
const getBackendUrlFromJutroApp = backendTarget => {
  if (!Object.values(_internal.Target).includes(backendTarget)) {
    throw new Error("Unsupported backend target: ".concat(backendTarget, ". It is possible that you have passed an invalid target when generating the SDK."));
  }
  const baseUrl = getConfigStringValue("JUTRO_".concat(backendTarget, "_CLOUD_API_URL"));
  if (baseUrl) {
    return "".concat(baseUrl, "/rest/");
  }
  throw new Error("No target URL found in config for target ".concat(backendTarget));
};
const getAuthFromJutroApp = () => {
  const basicUsername = getConfigStringValue('REACT_APP_BASIC_USERNAME');
  const basicPassword = getConfigStringValue('REACT_APP_BASIC_PASSWORD');
  if (basicUsername && basicPassword) {
    return {
      authType: _internal.AuthType.Basic,
      basicUsername,
      basicPassword
    };
  }
  if ((0, _config.getConfigValue)('JUTRO_AUTH_ENABLED', false)) {
    throw new Error('JWT auth (JUTRO_AUTH_ENABLED) is enabled but you have not supplied a getAccessToken function.');
  }
  if ((0, _config.getConfigValue)('ENABLE_ANONYMOUS_AUTH', false)) {
    return {
      authType: _internal.AuthType.Anonymous
    };
  }
  return {
    authType: _internal.AuthType.Unauthenticated
  };
};
const getConfigStringValue = configProp => {
  var _getConfigValue;
  return (0, _config.getConfigValue)(configProp) ? (_getConfigValue = (0, _config.getConfigValue)(configProp)) === null || _getConfigValue === void 0 ? void 0 : _getConfigValue.toString() : undefined;
};