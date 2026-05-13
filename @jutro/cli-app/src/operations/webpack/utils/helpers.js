"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isJsxRuntimeEnabled = exports.getDevSocket = exports.createEnvironmentHash = void 0;
var _crypto = require("crypto");
const isJsxRuntimeEnabled = () => {
  if (process.env.DISABLE_NEW_JSX_TRANSFORM === 'true') {
    return false;
  }
  try {
    require.resolve('react/jsx-runtime');
    return true;
  } catch (e) {
    return false;
  }
};
exports.isJsxRuntimeEnabled = isJsxRuntimeEnabled;
const createEnvironmentHash = env => {
  const hash = (0, _crypto.createHash)('md5');
  hash.update(JSON.stringify(env));
  return hash.digest('hex');
};
exports.createEnvironmentHash = createEnvironmentHash;
const getDevSocket = (warningLogger, errorLogger) => ({
  errors: errors => {
    errorLogger(errors.join(', '));
  },
  warnings: warnings => {
    warningLogger(warnings.join(', '));
  }
});
exports.getDevSocket = getDevSocket;