"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Config = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _chalk = _interopRequireDefault(require("chalk"));
var _fsExtra = _interopRequireDefault(require("fs-extra"));
var _cloneDeep = _interopRequireDefault(require("lodash/cloneDeep"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _isEqual = _interopRequireDefault(require("lodash/isEqual"));
var _path = _interopRequireDefault(require("path"));
let Config = exports.Config = function () {
  function Config() {
    (0, _classCallCheck2.default)(this, Config);
    (0, _defineProperty2.default)(this, "_configPath", void 0);
    (0, _defineProperty2.default)(this, "_cachePath", void 0);
    (0, _defineProperty2.default)(this, "_cache", void 0);
    (0, _defineProperty2.default)(this, "_configuration", void 0);
    (0, _defineProperty2.default)(this, "defaultConfig", {});
    (0, _defineProperty2.default)(this, "cliLogoConfig", void 0);
  }
  (0, _createClass2.default)(Config, [{
    key: "configuration",
    get: function () {
      return this._configuration;
    },
    set: function (value) {
      this._configuration = value;
    }
  }, {
    key: "init",
    value: function init(configDir, cacheDir, logoOverride) {
      this._configPath = _path.default.join(configDir, 'config.json');
      if (!_fsExtra.default.existsSync(this._configPath)) {
        this.createDefaultConfigFile();
      } else {
        this.setupConfiguration();
      }
      if (cacheDir) {
        this._cachePath = _path.default.join(cacheDir, 'cache.json');
        this.setupCache();
      }
      this.cliLogoConfig = logoOverride;
    }
  }, {
    key: "configPath",
    get: function () {
      return this._configPath;
    }
  }, {
    key: "getCacheValue",
    value: function getCacheValue(key) {
      return this._cache[key];
    }
  }, {
    key: "setCacheValue",
    value: function setCacheValue(key, value) {
      this._cache[key] = value;
      _fsExtra.default.writeFileSync(this._cachePath, JSON.stringify(this._cache, null, 2));
    }
  }, {
    key: "clearCache",
    value: function clearCache() {
      this.resetFile(this._cachePath);
      this.setupCache();
    }
  }, {
    key: "clearConfig",
    value: function clearConfig() {
      this.resetFile(this._configPath);
      this.setupConfiguration();
    }
  }, {
    key: "cliInfo",
    value: function cliInfo() {
      console.log(_chalk.default.green("Config file location: ".concat(this._configPath)));
      console.log(_chalk.default.green("Cache file location: ".concat(this._cachePath)));
    }
  }, {
    key: "createDefaultConfigFile",
    value: function createDefaultConfigFile() {
      console.log(_chalk.default.yellow("Config file not found, creating default file here: ".concat(this._configPath)));
      _fsExtra.default.mkdirSync(_path.default.dirname(this._configPath), {
        recursive: true
      });
      _fsExtra.default.writeFileSync(this._configPath, JSON.stringify(this.defaultConfig, null, 2));
      console.log(_chalk.default.yellow("Default config file created at: ".concat(this._configPath, ".")));
      if (!this.isValidConfig(this.defaultConfig)) {
        throw new Error('Please populate the necessary parameters in the config file before running the CLI again.');
      }
    }
  }, {
    key: "resetFile",
    value: function resetFile(filePath) {
      if (_fsExtra.default.existsSync(filePath)) {
        try {
          console.log(_chalk.default.yellow("Resetting cli by removing file at: ".concat(filePath)));
          _fsExtra.default.removeSync(filePath);
        } catch (error) {
          console.log(_chalk.default.red("Attempt to reset configuration by removing file at ".concat(filePath, " failed")));
          throw error;
        }
      }
    }
  }, {
    key: "isValidConfig",
    value: function isValidConfig(_config) {
      return true;
    }
  }, {
    key: "setupConfiguration",
    value: function setupConfiguration() {
      let userConfig;
      if (_fsExtra.default.existsSync(this._configPath)) {
        userConfig = this.updateConfig();
      }
      if (!userConfig) {
        this.createDefaultConfigFile();
      } else if (!this.isValidConfig(userConfig)) {
        throw new Error('Invalid configurations. Please refer to documentation for an example on how to configure the cli. Program will now exit.');
      } else {
        this.configuration = userConfig;
      }
    }
  }, {
    key: "updateConfig",
    value: function updateConfig() {
      const existingConfig = _fsExtra.default.readJsonSync(this._configPath);
      let updatedConfig = (0, _cloneDeep.default)(existingConfig);
      if (!(0, _isEmpty.default)(this.defaultConfig)) {
        for (const _ref of Object.entries(this.defaultConfig)) {
          var _ref2 = (0, _slicedToArray2.default)(_ref, 2);
          const key = _ref2[0];
          const value = _ref2[1];
          if (!(key in existingConfig)) {
            updatedConfig[key] = value;
            console.log(_chalk.default.yellow("Adding new config for: ".concat(key)));
          }
        }
        if (!this.isValidConfig(updatedConfig)) {
          console.log(_chalk.default.red("Configuration is invalid. Config at ".concat(this._configPath, " will remain the same.")));
          updatedConfig = existingConfig;
          throw new Error('Invalid configurations, program will now exit.');
        } else if (!(0, _isEqual.default)(updatedConfig, existingConfig)) {
          try {
            console.log(_chalk.default.yellow("Updating existing config at ".concat(this._configPath)));
            _fsExtra.default.writeFileSync(this._configPath, JSON.stringify(updatedConfig, null, 2));
          } catch (error) {
            console.log(_chalk.default.red("Configuration was updated but writing to config file at ".concat(this._configPath, " failed.")));
            console.log(_chalk.default.red(error.toString()));
          }
        }
      }
      return updatedConfig;
    }
  }, {
    key: "setupCache",
    value: function setupCache() {
      let userCache;
      if (_fsExtra.default.existsSync(this._cachePath)) {
        userCache = _fsExtra.default.readJsonSync(this._cachePath);
      }
      if (!userCache) {
        console.log(_chalk.default.yellow("Cache file not found, creating new cache file here: ".concat(this._cachePath)));
        try {
          _fsExtra.default.mkdirSync(_path.default.dirname(this._cachePath), {
            recursive: true
          });
          _fsExtra.default.writeFileSync(this._cachePath, JSON.stringify({}, null, 2));
        } catch (error) {
          console.log(_chalk.default.red("Creation of cache file at ".concat(this._cachePath, " failed. Cache will be disabled")));
          console.log(_chalk.default.red(error.toString()));
        }
        userCache = {};
      }
      this._cache = userCache;
    }
  }]);
  return Config;
}();