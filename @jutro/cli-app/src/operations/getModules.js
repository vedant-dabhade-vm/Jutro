"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getModules = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _path = _interopRequireDefault(require("path"));
var _resolve = _interopRequireDefault(require("resolve"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const getWebpackAliases = function (paths) {
  let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const baseUrl = options.baseUrl;
  if (!baseUrl) {
    return null;
  }
  const baseUrlResolved = _path.default.resolve(paths.appPath, baseUrl);
  if (_path.default.relative(paths.appPath, baseUrlResolved) === '') {
    return {
      src: paths.appSrc
    };
  }
  return null;
};
const getJestAliases = function (paths) {
  let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const baseUrl = options.baseUrl;
  if (!baseUrl) {
    return null;
  }
  const baseUrlResolved = _path.default.resolve(paths.appPath, baseUrl);
  if (_path.default.relative(paths.appPath, baseUrlResolved) === '') {
    return {
      '^src/(.*)$': '<rootDir>/src/$1'
    };
  }
  return null;
};
const getAdditionalModulePaths = function (paths) {
  let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const baseUrl = options.baseUrl;
  if (!baseUrl) {
    return null;
  }
  const baseUrlResolved = _path.default.resolve(paths.appPath, baseUrl);
  if (_path.default.relative(paths.appNodeModules, baseUrlResolved) === '') {
    return null;
  }
  if (_path.default.relative(paths.appSrc, baseUrlResolved) === '') {
    return [paths.appSrc];
  }
  if (_path.default.relative(paths.appPath, baseUrlResolved) === '') {
    return null;
  }
  throw new Error("Your project's `baseUrl` can only be set to `.`,`src` or `node_modules`. Jutro does not support other values at this time.");
};
const getTsOrJsConfig = async paths => {
  const hasTsConfig = (0, _fsExtra.existsSync)(paths.appTsConfig);
  const hasJsConfig = (0, _fsExtra.existsSync)(paths.appJsConfig);
  if (hasJsConfig && hasTsConfig) {
    throw new Error('You have both a tsconfig.json and a jsconfig.json. If you are using TypeScript please remove your jsconfig.json file.');
  }
  if (hasTsConfig) {
    const ts = await Promise.resolve("".concat(_resolve.default.sync('typescript', {
      basedir: paths.appNodeModules
    }))).then(s => _interopRequireWildcard(require(s)));
    return ts.default.readConfigFile(paths.appTsConfig, ts.sys.readFile).config;
  }
  if (hasJsConfig) {
    const js = await Promise.resolve("".concat(paths.appJsConfig)).then(s => _interopRequireWildcard(require(s)));
    return js.default;
  }
  return undefined;
};
const getModules = async paths => {
  const properConfig = (await getTsOrJsConfig(paths)) || {};
  const _ref = properConfig || {},
    _ref$compilerOptions = _ref.compilerOptions,
    compilerOptions = _ref$compilerOptions === void 0 ? {} : _ref$compilerOptions;
  const additionalModulePaths = getAdditionalModulePaths(paths, compilerOptions);
  return {
    additionalModulePaths,
    webpackAliases: getWebpackAliases(paths, compilerOptions),
    jestAliases: getJestAliases(paths, compilerOptions)
  };
};
exports.getModules = getModules;