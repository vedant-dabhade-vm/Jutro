"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.overrideWebpack = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _copyWebpackPlugin = _interopRequireDefault(require("copy-webpack-plugin"));
var _customizeCra = require("customize-cra");
var _pipe = _interopRequireDefault(require("lodash/fp/pipe"));
var _path = _interopRequireDefault(require("path"));
var _webpack = require("webpack");
var _cliCommon = require("@jutro/cli-common");
var _babel = require("./utils/babel");
var _helpers = require("./utils/helpers");
var _loaders = require("./utils/loaders");
var _moduleFederation = require("./utils/moduleFederation");
var _styles = require("./utils/styles");
const identity = inp => inp;
const overrideWebpack = (baseWebpackConfig, clientOverrides, envVars, webpackEnv) => {
  let jutroVersion = '';
  try {
    jutroVersion = require(_path.default.resolve(require.resolve('@jutro/components').replace(/(src[\\/])?index\.(t|j)s/, '/package.json'))).version;
  } catch (error) {
    (0, _cliCommon.logWarn)("Webpack configuration could not be overwritten because the jutro version could not be inferred. Error: ".concat(error));
    return baseWebpackConfig;
  }
  const _ref = clientOverrides || {},
    loaders = _ref.loaders,
    plugins = _ref.plugins,
    moduleFederation = _ref.moduleFederation,
    config = _ref.config,
    final = _ref.final;
  const _ref2 = loaders || {},
    _ref2$babelLoaderApp = _ref2.babelLoaderApp,
    overrideAppBabelLoader = _ref2$babelLoaderApp === void 0 ? identity : _ref2$babelLoaderApp,
    _ref2$babelLoaderPkg = _ref2.babelLoaderPkg,
    overridePkgBabelLoader = _ref2$babelLoaderPkg === void 0 ? identity : _ref2$babelLoaderPkg,
    _ref2$custom = _ref2.custom,
    custom = _ref2$custom === void 0 ? [] : _ref2$custom;
  const _ref3 = config || {},
    alias = _ref3.alias;
  const isEnvDevelopment = webpackEnv === 'development';
  const isEnvProduction = webpackEnv === 'production';
  const isFastRefreshUsed = envVars.raw.FAST_REFRESH !== false;
  const shouldUseSourceMap = envVars.raw.GENERATE_SOURCEMAP !== false;
  const shouldSkipSvgSprites = envVars.raw.JUTRO_DISABLE_LEGACY_ICONS === 'true';
  const hasJsxRuntime = (0, _helpers.isJsxRuntimeEnabled)();
  const appName = typeof envVars.raw.JUTRO_APP_ID === 'string' ? envVars.raw.JUTRO_APP_ID : undefined;
  const babelLoadersOptions = {
    isEnvDevelopment,
    isEnvProduction,
    isFastRefreshUsed,
    shouldUseSourceMap,
    hasJsxRuntime
  };
  const amendConfigEntry = rootConfig => ({
    ...rootConfig,
    entry: [require.resolve('./utils/publicPathEntry'), ...(rootConfig === null || rootConfig === void 0 ? void 0 : rootConfig.entry), shouldSkipSvgSprites ? null : require.resolve('./utils/iconsEntry')].filter(Boolean)
  });
  const setupEnvVariables = (0, _customizeCra.addWebpackPlugin)(new _webpack.DefinePlugin({
    '__TEST__': webpackEnv === 'test',
    '__DEV__': isEnvDevelopment,
    '__PROD__': isEnvProduction,
    '__JUTRO_VERSION__': JSON.stringify(jutroVersion),
    '__FULL_ENV__': JSON.stringify(envVars.raw.__FULL_ENV__)
  }));
  const setupAliases = createAliasOverride(alias);
  const setupBabelForApp = (0, _customizeCra.addWebpackModuleRule)(overrideAppBabelLoader((0, _babel.babelLoaderApp)(babelLoadersOptions)));
  const setupBabelForGeneral = (0, _customizeCra.addWebpackModuleRule)((0, _babel.babelLoaderOther)(babelLoadersOptions));
  const setupBabelForPackages = (0, _customizeCra.addWebpackModuleRule)(overridePkgBabelLoader((0, _babel.babelLoaderJutro)(babelLoadersOptions)));
  const setupCustomLoaders = custom.map(loader => (0, _customizeCra.addWebpackModuleRule)(loader));
  const setupCommonStyleLoaders = (0, _styles.styleLoadersFactory)({
    isEnvDevelopment,
    isEnvProduction,
    shouldUseSourceMap,
    appClassNamesPrefix: appName !== null && appName !== void 0 ? appName : undefined
  }).map(loader => (0, _customizeCra.addWebpackModuleRule)(loader));
  const setupJson5Loader = (0, _customizeCra.addWebpackModuleRule)(_loaders.json5Loader);
  const setupGwIconsLoader = shouldSkipSvgSprites ? identity : (0, _customizeCra.addWebpackModuleRule)(_loaders.svgGwIconLoaderRule);
  const setupPluginsOverride = createPluginsOverride(plugins);
  const setupModuleFederation = (0, _moduleFederation.createModuleFederation)(moduleFederation ? {
    ...moduleFederation,
    name: appName !== null && appName !== void 0 ? appName : moduleFederation === null || moduleFederation === void 0 ? void 0 : moduleFederation.name
  } : undefined);
  const setupMicroFrontendSdkCopy = copyMicroFrontendSdk;
  const setupOidcServiceWorkerCopy = copyOidcServiceWorker;
  return (0, _pipe.default)(setupAliases, setupGwIconsLoader, setupJson5Loader, setupEnvVariables, ...setupCustomLoaders, ...setupCommonStyleLoaders, setupBabelForPackages, setupBabelForApp, setupBabelForGeneral, setupPluginsOverride, setupModuleFederation, amendConfigEntry, setupMicroFrontendSdkCopy, setupOidcServiceWorkerCopy, final || identity)(baseWebpackConfig);
};
exports.overrideWebpack = overrideWebpack;
const createPluginsOverride = plugins => config => {
  if (!plugins) {
    return config;
  }
  if (Array.isArray(plugins)) {
    return {
      ...config,
      plugins: [...(config.plugins || []), ...plugins]
    };
  }
  if (typeof plugins === 'function') {
    return {
      ...config,
      plugins: plugins(config.plugins || [])
    };
  }
  return config;
};
const createAliasOverride = aliases => config => {
  var _config$resolve;
  return {
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        ...((_config$resolve = config.resolve) === null || _config$resolve === void 0 ? void 0 : _config$resolve.alias),
        ...aliases
      }
    }
  };
};
const tryResolve = file => {
  try {
    return require.resolve(file);
  } catch (e) {
    return false;
  }
};
const copyMicroFrontendSdk = config => {
  const pathToSdk = tryResolve('@jutro/micro-frontends/jutro-micro-frontends.js') || tryResolve('@jutro/micro-frontends/dist/jutro-micro-frontends.js') || false;
  if (!pathToSdk) {
    return config;
  }
  return (0, _customizeCra.addWebpackPlugin)(new _copyWebpackPlugin.default({
    patterns: [pathToSdk]
  }))(config);
};
const copyOidcServiceWorker = config => {
  const serviceWorkerPath = tryResolve('@axa-fr/oidc-client-service-worker/dist/OidcServiceWorker.js');
  const trustedDomainsPath = tryResolve('@jutro/auth/OidcTrustedDomains.js') || tryResolve('@jutro/auth/dist/OidcTrustedDomains.js');
  if (!serviceWorkerPath || !trustedDomainsPath) {
    return config;
  }
  return (0, _customizeCra.addWebpackPlugin)(new _copyWebpackPlugin.default({
    patterns: [serviceWorkerPath, trustedDomainsPath]
  }))(config);
};