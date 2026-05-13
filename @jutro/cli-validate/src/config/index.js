"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.load = load;
var _rcConfigLoader = require("rc-config-loader");
var _cliCommon = require("@jutro/cli-common");
function load(customConfigFilePath) {
  const packageName = 'lighthouse';
  let config = customConfigFilePath ? (0, _rcConfigLoader.rcFile)(packageName, {
    configFileName: customConfigFilePath
  }) : (0, _rcConfigLoader.rcFile)(packageName);
  if (config) {
    (0, _cliCommon.log)("Using provided config file at '".concat(config.filePath, "'."));
  } else {
    config = (0, _rcConfigLoader.rcFile)(packageName, {
      cwd: __dirname,
      configFileName: 'defaultConfig.js'
    });
    (0, _cliCommon.log)("Using default config. Config: ".concat(JSON.stringify(config.config, undefined, 2)));
  }
  return config.config;
}