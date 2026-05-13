"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.init = exports.getClientEnvironment = exports.environmentTypes = void 0;
var _fs = require("fs");
var _isString = _interopRequireDefault(require("lodash/isString"));
var _path = _interopRequireDefault(require("path"));
var _env = require("../../../utils/env");
var _paths = _interopRequireDefault(require("./paths"));
const environmentTypes = exports.environmentTypes = ['development', 'production'];
delete require.cache[require.resolve('./paths')];
const init = function () {
  let mode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _env.DEVELOPMENT_ENV;
  const paths = (0, _paths.default)();
  process.env.NODE_ENV = mode;
  process.env.BABEL_ENV = mode;
  const NODE_ENV = process.env.NODE_ENV;
  if (!NODE_ENV) {
    throw new Error('The NODE_ENV environment variable is required but was not specified.');
  }
  const dotenvFiles = ["".concat(paths.dotenv, ".").concat(NODE_ENV, ".local"), NODE_ENV !== 'test' && "".concat(paths.dotenv, ".local"), "".concat(paths.dotenv, ".").concat(NODE_ENV), paths.dotenv].filter(_isString.default);
  dotenvFiles.forEach(dotenvFile => {
    if ((0, _fs.existsSync)(dotenvFile)) {
      require('dotenv-expand')(require('dotenv').config({
        path: dotenvFile
      }));
    }
  });
  const appDirectory = (0, _fs.realpathSync)(process.cwd());
  process.env.NODE_PATH = (process.env.NODE_PATH || '').split(_path.default.delimiter).filter(folder => folder && !_path.default.isAbsolute(folder)).map(folder => _path.default.resolve(appDirectory, folder)).join(_path.default.delimiter);
};
exports.init = init;
const ALLOWED_ENV_KEYS = /^(REACT_APP_|JUTRO_)/i;
const getClientEnvironment = function () {
  let _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    publicUrl = _ref.publicUrl,
    moduleFederationConfig = _ref.moduleFederationConfig;
  const paths = (0, _paths.default)();
  if (process.env.JUTRO_APP_CLIENT_ICONS_PATH !== undefined) {
    process.env.JUTRO_APP_CLIENT_ICONS_PATH = paths.fromAppRoot(process.env.JUTRO_APP_CLIENT_ICONS_PATH);
  }
  if (!process.env.JUTRO_CSS_SCOPE) {
    var _process$env$JUTRO_AP, _ref2;
    const cssScope = (_process$env$JUTRO_AP = process.env.JUTRO_APP_ID) !== null && _process$env$JUTRO_AP !== void 0 ? _process$env$JUTRO_AP : moduleFederationConfig === null || moduleFederationConfig === void 0 ? void 0 : moduleFederationConfig.name;
    process.env.JUTRO_CSS_SCOPE = (_ref2 = (moduleFederationConfig === null || moduleFederationConfig === void 0 ? void 0 : moduleFederationConfig.exposes) && cssScope) !== null && _ref2 !== void 0 ? _ref2 : '';
  }
  const raw = Object.keys(process.env).filter(key => ALLOWED_ENV_KEYS.test(key)).reduce((env, key) => ({
    ...env,
    __FULL_ENV__: {
      ...env.__FULL_ENV__,
      [key]: process.env[key]
    },
    [key]: process.env[key]
  }), {
    NODE_ENV: process.env.NODE_ENV || _env.DEVELOPMENT_ENV,
    BABEL_ENV: process.env.BABEL_ENV || _env.DEVELOPMENT_ENV,
    PUBLIC_URL: publicUrl,
    WDS_SOCKET_HOST: process.env.WDS_SOCKET_HOST,
    WDS_SOCKET_PATH: process.env.WDS_SOCKET_PATH,
    WDS_SOCKET_PORT: process.env.WDS_SOCKET_PORT,
    FAST_REFRESH: process.env.FAST_REFRESH !== 'false',
    GENERATE_SOURCEMAP: process.env.GENERATE_SOURCEMAP !== 'false',
    __FULL_ENV__: {},
    JUTRO_WP5_BUILD: true
  });
  const stringified = {
    'process.env': Object.keys(raw).reduce((env, key) => ({
      ...env,
      [key]: JSON.stringify(raw[key])
    }), {
      JUTRO_APP_CLIENT_ICONS_PATH: null
    })
  };
  return {
    raw,
    stringified
  };
};
exports.getClientEnvironment = getClientEnvironment;