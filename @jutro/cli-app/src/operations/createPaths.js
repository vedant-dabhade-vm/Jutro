"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createPaths = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _fsExtra = require("fs-extra");
var _path = _interopRequireDefault(require("path"));
var _process = _interopRequireDefault(require("process"));
var _env = require("../utils/env");
const FILE_EXTENSIONS = ['mjs', 'js', 'ts', 'tsx', 'jsx'];
const resolveAppPaths = appDirectory => relativePath => _path.default.resolve(appDirectory, relativePath);
const resolveModule = (resolveFn, filePath) => FILE_EXTENSIONS.map(extension => resolveFn("".concat(filePath, ".").concat(extension))).find(entryPath => (0, _fsExtra.existsSync)(entryPath)) || resolveFn("".concat(filePath, ".js"));
const getDefaultPathsConfig = (resolveFn, additionalPaths) => {
  const buildPath = _process.default.env.BUILD_PATH || _env.BUILD_PATH_DIST_ENV;
  return {
    dotenv: resolveFn('.env'),
    appPath: resolveFn('.'),
    appBuild: resolveFn(buildPath),
    appPublic: resolveFn('src/assets'),
    appHtml: resolveFn('html/index.html'),
    appIndexJs: resolveModule(resolveFn, 'src/index'),
    appIndexAsyncJs: resolveModule(resolveFn, 'src/indexAsync'),
    appPackageJson: resolveFn('package.json'),
    appSrc: resolveFn('src'),
    appTsConfig: resolveFn('tsconfig.json'),
    appJsConfig: resolveFn('jsconfig.json'),
    appJutroConfig: resolveFn('overrides.config.js'),
    yarnLockFile: resolveFn('yarn.lock'),
    testsSetup: resolveModule(resolveFn, 'src/setupTests'),
    proxySetup: resolveFn('src/setupProxy.js'),
    appNodeModules: resolveFn('node_modules'),
    appWebpackCache: resolveFn('node_modules/.cache'),
    appTsBuildInfoFile: resolveFn('node_modules/.cache/tsconfig.tsbuildinfo'),
    swSrc: resolveModule(resolveFn, 'src/service-worker'),
    fromAppRoot: resolveFn,
    ...additionalPaths
  };
};
const mapValues = (object, mapper) => Object.fromEntries(Object.entries(object !== null && object !== void 0 ? object : {}).map(_ref => {
  let _ref2 = (0, _slicedToArray2.default)(_ref, 2),
    key = _ref2[0],
    value = _ref2[1];
  return [key, mapper(value)];
}));
const mapPathsWithOverrides = (defaultPathsConfig, overridePaths, resolveFn) => {
  const custom = mapValues(overridePaths, val => resolveFn(val));
  return {
    ...defaultPathsConfig,
    ...custom
  };
};
const createPaths = (overridesPath, additionalPaths) => {
  var _require;
  const appDirectory = (0, _fsExtra.realpathSync)(_process.default.cwd());
  const resolveAppRelativePathFn = resolveAppPaths(appDirectory);
  const defaultPathsConfig = getDefaultPathsConfig(resolveAppRelativePathFn, additionalPaths);
  const overridePaths = (0, _fsExtra.existsSync)(overridesPath || resolveAppRelativePathFn('overrides.config.js')) ? (_require = require(overridesPath || resolveAppRelativePathFn('overrides.config.js'))) === null || _require === void 0 ? void 0 : _require.paths : null;
  if (typeof overridePaths === 'function') {
    return overridePaths(defaultPathsConfig);
  }
  return mapPathsWithOverrides(defaultPathsConfig, overridePaths, resolveAppRelativePathFn);
};
exports.createPaths = createPaths;