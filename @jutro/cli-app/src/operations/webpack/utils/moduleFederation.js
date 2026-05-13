"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createModuleFederation = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _identity = _interopRequireDefault(require("lodash/identity"));
var _merge = _interopRequireDefault(require("lodash/merge"));
var _webpack = _interopRequireDefault(require("webpack"));
var _paths = _interopRequireDefault(require("../configs/paths"));
const ModuleFederationPlugin = _webpack.default.container.ModuleFederationPlugin;
const createModuleFederation = moduleConfig => config => {
  if (!moduleConfig) {
    return config;
  }
  const overrideShared = moduleConfig.shared || _identity.default;
  const options = {
    ...moduleConfig,
    shared: overrideShared({})
  };
  if (moduleConfig.exposes) {
    if (moduleConfig.exposes === 'jutro-app') {
      options.exposes = {
        './startApp': [require.resolve('./iconsEntry'), './src/startApp']
      };
      options.filename = 'remoteEntry.[contenthash].js';
    } else {
      options.exposes = moduleConfig.exposes;
      options.filename = moduleConfig.filename || 'remoteEntry.[contenthash].js';
    }
    config.output = (0, _merge.default)(config.output || {}, {
      uniqueName: moduleConfig.name,
      publicPath: 'auto'
    });
  }
  const paths = (0, _paths.default)();
  config.entry = [paths.appIndexAsyncJs];
  return {
    ...config,
    plugins: [new ModuleFederationPlugin(options), ...(config.plugins || [])]
  };
};
exports.createModuleFederation = createModuleFederation;