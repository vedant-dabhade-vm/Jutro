"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.CLI_THEME_CONFIG_NAME = void 0;
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
require("core-js/modules/web.dom-collections.iterator.js");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _assertThisInitialized2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/assertThisInitialized"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _fsExtra = require("fs-extra");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _isString = _interopRequireDefault(require("lodash/isString"));
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _generateVariableOverrides = require("../../operations/generateVariableOverrides");
var _configPrompts = require("../../prompts/configPrompts");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
const CLI_THEME_CONFIG_NAME = exports.CLI_THEME_CONFIG_NAME = '.themesConfig.json';
let GenerateThemes = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GenerateThemes, _BaseCommand);
  var _super = _createSuper(GenerateThemes);
  function GenerateThemes() {
    var _this;
    (0, _classCallCheck2.default)(this, GenerateThemes);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call(this, ...args);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "parsedFlags", void 0);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "getConfigPath", () => {
      if (_this.parsedFlags && _this.parsedFlags.configPath) {
        const configPath = _this.parsedFlags.configPath;
        try {
          const fileContent = (0, _fsExtra.readFileSync)(configPath, 'utf-8');
          JSON.parse(fileContent);
          return configPath;
        } catch (error) {
          (0, _cliCommon.logError)("Invalid configuration provided at ".concat(configPath));
          process.exit(1);
        }
      }
      return (0, _path.join)(process.cwd(), 'src');
    });
    return _this;
  }
  (0, _createClass2.default)(GenerateThemes, [{
    key: "buildConfig",
    value: async function buildConfig() {
      const _await$buildThemeProm = await (0, _configPrompts.buildThemePrompt)(),
        theme = _await$buildThemeProm.theme,
        addAnother = _await$buildThemeProm.addAnother;
      const updatedConfig = this.addThemeToConfig(theme);
      this.writeConfig(updatedConfig);
      if (addAnother) {
        await this.buildConfig();
      }
    }
  }, {
    key: "getThemesBundle",
    value: async function getThemesBundle() {
      const config = this.readConfig();
      if (!(0, _isEmpty.default)(config)) {
        return config;
      }
      if (!(await (0, _configPrompts.configConfirmationPrompt)(CLI_THEME_CONFIG_NAME))) {
        process.exit(0);
      }
      await this.buildConfig();
      return this.getThemesBundle();
    }
  }, {
    key: "readConfig",
    value: function readConfig() {
      const resolvedConfigPath = this.getConfigPath();
      try {
        const configPath = (0, _fsExtra.statSync)(resolvedConfigPath).isFile() ? resolvedConfigPath : (0, _path.join)(resolvedConfigPath, CLI_THEME_CONFIG_NAME);
        return (0, _fsExtra.readJSONSync)(configPath);
      } catch (e) {
        return null;
      }
    }
  }, {
    key: "writeConfig",
    value: function writeConfig(config) {
      const resolvedConfigPath = this.getConfigPath();
      let configPath = '';
      try {
        configPath = (0, _fsExtra.statSync)(resolvedConfigPath).isFile() ? resolvedConfigPath : (0, _path.join)(resolvedConfigPath, CLI_THEME_CONFIG_NAME);
        (0, _fsExtra.writeJSONSync)(configPath, config, {
          spaces: 2
        });
      } catch {
        (0, _cliCommon.logError)("Error saving configuration to ".concat(configPath));
        process.exit(1);
      }
    }
  }, {
    key: "addThemeToConfig",
    value: function addThemeToConfig(theme) {
      const config = this.readConfig();
      return config ? {
        ...config,
        [theme.name]: theme
      } : {
        [theme.name]: theme
      };
    }
  }, {
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(GenerateThemes),
        parsedFlags = (0, _flags.default)(_this$parse);
      this.parsedFlags = parsedFlags;
      this.loadEnvFiles();
      await (0, _generateVariableOverrides.buildThemes)(await this.getThemesBundle(), this.getAppId());
    }
  }, {
    key: "loadEnvFiles",
    value: function loadEnvFiles() {
      var _env;
      const dotenvPath = (0, _path.resolve)(process.cwd(), (_env = '.env') !== null && _env !== void 0 ? _env : '');
      const NODE_ENV = process.env.NODE_ENV;
      const dotenvFiles = ["".concat(dotenvPath, ".").concat(NODE_ENV, ".local"), NODE_ENV !== 'test' && "".concat(dotenvPath, ".local"), NODE_ENV && "".concat(dotenvPath, ".").concat(NODE_ENV), dotenvPath].filter(_isString.default);
      dotenvFiles.forEach(dotenvFile => {
        if ((0, _fsExtra.existsSync)(dotenvFile)) {
          require('dotenv-expand')(require('dotenv').config({
            path: dotenvFile
          }));
        }
      });
    }
  }, {
    key: "getAppId",
    value: function getAppId() {
      var _this$parsedFlags;
      if (!((_this$parsedFlags = this.parsedFlags) !== null && _this$parsedFlags !== void 0 && _this$parsedFlags.encapsulateThemes)) {
        return undefined;
      }
      if (process.env.JUTRO_APP_ID) {
        return process.env.JUTRO_APP_ID;
      }
      (0, _cliCommon.logError)('Option --encapsulateThemes was set but app id could not be determined using JUTRO_APP_ID.');
      return undefined;
    }
  }]);
  return GenerateThemes;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GenerateThemes, "description", 'Generates a `.css` file that can be used for a new theme definition in a Jutro app');
(0, _defineProperty2.default)(GenerateThemes, "examples", ["$ <%- config.bin %> generate:themes"]);
(0, _defineProperty2.default)(GenerateThemes, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  configPath: _flagsInstanceProperty2(_command).string({
    char: 'c',
    description: "Defines the path of the directory that contains the ".concat(CLI_THEME_CONFIG_NAME, " file")
  }),
  encapsulateThemes: _flagsInstanceProperty2(_command).boolean({
    char: 's',
    description: "When the app is used as a micro frontend, generated themes will be scoped to this app, not the shell app. CSS selector will include JUTRO_APP_ID value.",
    default: false
  })
});