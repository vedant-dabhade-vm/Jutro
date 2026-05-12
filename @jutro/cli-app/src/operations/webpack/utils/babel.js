"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.babelLoaderOther = exports.babelLoaderJutro = exports.babelLoaderApp = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fs = require("fs");
var _path = _interopRequireDefault(require("path"));
var _paths = _interopRequireDefault(require("../configs/paths"));
const hasJsxRuntime = (() => {
  if (process.env.DISABLE_NEW_JSX_TRANSFORM === 'true') {
    return false;
  }
  try {
    require.resolve('react/jsx-runtime');
    return true;
  } catch (e) {
    return false;
  }
})();
const babelLoaderApp = _ref => {
  let isEnvProduction = _ref.isEnvProduction,
    isEnvDevelopment = _ref.isEnvDevelopment,
    isFastRefreshUsed = _ref.isFastRefreshUsed;
  const paths = (0, _paths.default)();
  const appBabelConfig = paths.fromAppRoot('babel.config.js');
  const actualBabelConfig = (0, _fs.existsSync)(appBabelConfig) ? require(appBabelConfig) : {
    presets: [require.resolve('@jutro/babel-preset')]
  };
  const baseBabelOptions = {
    ...actualBabelConfig,
    babelrc: false,
    configFile: false,
    cacheDirectory: true,
    cacheCompression: false
  };
  return {
    test: /\.(js|mjs|jsx|ts|tsx)$/,
    include: paths.appSrc,
    loader: require.resolve('babel-loader'),
    options: {
      ...baseBabelOptions,
      compact: isEnvProduction,
      plugins: [isEnvDevelopment && isFastRefreshUsed && require.resolve('react-refresh/babel'), ...(baseBabelOptions.plugins || [])].filter(Boolean),
      overrides: [{
        presets: [[require.resolve('@jutro/babel-preset'), {
          jsxRuntime: hasJsxRuntime
        }]]
      }]
    }
  };
};
exports.babelLoaderApp = babelLoaderApp;
const babelLoaderJutro = _ref2 => {
  let isEnvProduction = _ref2.isEnvProduction;
  const paths = (0, _paths.default)();
  const appBabelConfig = paths.fromAppRoot('babel.config.js');
  const actualBabelConfig = (0, _fs.existsSync)(appBabelConfig) ? require(appBabelConfig) : {
    presets: [require.resolve('@jutro/babel-preset')]
  };
  const baseBabelOptions = {
    ...actualBabelConfig,
    babelrc: false,
    configFile: false,
    cacheDirectory: true,
    cacheCompression: false
  };
  return {
    test: /\.(t|j)sx?$/,
    loader: require.resolve('babel-loader'),
    exclude: [/[\\/]node_modules[\\/](?!@jutro)/],
    options: {
      ...baseBabelOptions,
      compact: isEnvProduction,
      overrides: [{
        presets: [[require.resolve('@jutro/babel-preset'), {
          jsxRuntime: hasJsxRuntime
        }]]
      }]
    }
  };
};
exports.babelLoaderJutro = babelLoaderJutro;
const babelLoaderOther = _ref3 => {
  let shouldUseSourceMap = _ref3.shouldUseSourceMap;
  const baseBabelPresetPath = require.resolve('@jutro/babel-preset');
  const parts = baseBabelPresetPath.split(_path.default.sep);
  parts.pop();
  parts.push('basic.js');
  return {
    loader: require.resolve('babel-loader'),
    test: /\.(js|mjs)$/,
    include: /node_modules/,
    exclude: [/@babel(?:\/|\\{1,2})runtime/],
    options: {
      compact: false,
      sourceMaps: shouldUseSourceMap,
      inputSourceMap: shouldUseSourceMap,
      presets: [parts.join(_path.default.sep)]
    }
  };
};
exports.babelLoaderOther = babelLoaderOther;