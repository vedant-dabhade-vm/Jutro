"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createConfig = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _env = require("../utils/env");
var _createPaths = require("./createPaths");
var _embedClientConfig = require("./embedClientConfig");
var _getConfigInitialOptions = require("./getConfigInitialOptions");
var _getModules = require("./getModules");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const setEnvVariables = () => {
  const isDev = _process.default.env.NODE_ENV === _env.DEVELOPMENT_ENV;
  _process.default.env.TZ = _process.default.env.TZ || isDev ? _env.TZ_GMT_ENV : _env.TZ_UTC_ENV;
};
const getClientConfig = async jestConfigPath => {
  if (!(0, _fsExtra.existsSync)(jestConfigPath)) {
    (0, _cliCommon.logWarn)("No jest config has been found on the following path: ".concat(jestConfigPath));
    return null;
  }
  const clientConfig = await Promise.resolve("".concat(jestConfigPath)).then(s => _interopRequireWildcard(require(s)));
  return clientConfig.default;
};
const createConfig = async (jestConfigPath, overridesPath) => {
  setEnvVariables();
  const paths = (0, _createPaths.createPaths)(overridesPath);
  const modules = await (0, _getModules.getModules)(paths);
  const initialConfig = (0, _getConfigInitialOptions.getConfigInitialOptions)(modules);
  const clientConfig = await getClientConfig(jestConfigPath);
  return (0, _embedClientConfig.embedClientConfig)(clientConfig, initialConfig) || {};
};
exports.createConfig = createConfig;