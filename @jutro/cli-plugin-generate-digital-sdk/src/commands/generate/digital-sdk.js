"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mergeConfigWithCredentials = exports.default = void 0;
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
require("core-js/modules/web.dom-collections.iterator.js");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _command = require("@oclif/command");
var _core = require("@oclif/core");
var _cliCommon = require("@jutro/cli-common");
var _sdkGenerator = require("@jutro/sdk-generator");
var _SdkConfig = _interopRequireDefault(require("../../config/SdkConfig"));
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let JutroSdkCli = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(JutroSdkCli, _BaseCommand);
  var _super = _createSuper(JutroSdkCli);
  function JutroSdkCli() {
    (0, _classCallCheck2.default)(this, JutroSdkCli);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(JutroSdkCli, [{
    key: "init",
    value: async function init() {
      _SdkConfig.default.init(this.config.configDir);
    }
  }, {
    key: "catch",
    value: async function _catch(err) {
      if (err instanceof Error) {
        this.error(err);
      }
    }
  }, {
    key: "promptForCredentials",
    value: async function promptForCredentials(targetUrl) {
      _core.CliUx.ux.log("Please provide the Auth Credentials for configuration: ".concat(targetUrl));
      const username = await _core.CliUx.ux.prompt('Username');
      const password = await _core.CliUx.ux.prompt('Password', {
        type: 'hide'
      });
      _core.CliUx.ux.log();
      return {
        username,
        password
      };
    }
  }, {
    key: "promptForAllCredentials",
    value: async function promptForAllCredentials(targetURLs) {
      const result = await targetURLs.reduce(async (previousPromise, targetURL) => {
        const acc = await previousPromise;
        return {
          ...acc,
          [targetURL]: await this.promptForCredentials(targetURL)
        };
      }, Promise.resolve({}));
      return result;
    }
  }, {
    key: "getAllCredentials",
    value: async function getAllCredentials(configs, basicUsername, basicPassword) {
      const distinctURLs = [...new Set(configs.filter(config => !config.disableSchemaGeneration).map(config => config.targetUrl))];
      if (basicUsername && basicPassword) {
        return distinctURLs.reduce((acc, url) => ({
          ...acc,
          [url]: {
            username: basicUsername,
            password: basicPassword
          }
        }), {});
      }
      return this.promptForAllCredentials(distinctURLs);
    }
  }, {
    key: "run",
    value: async function run() {
      var _configuration$optInF;
      const _ref = this.parse(JutroSdkCli),
        flags = (0, _flags.default)(_ref);
      const output = flags.output,
        outputPath = flags.outputPath,
        dryRun = flags.dryRun,
        configPath = flags.configPath,
        basicUsername = flags.basicUsername,
        basicPassword = flags.basicPassword;
      if (output) {
        _core.CliUx.ux.warn("(output parameter deprecated - use outputPath parameter)");
      }
      if (configPath) {
        _SdkConfig.default.init(configPath);
      }
      const sdksConfigurations = _SdkConfig.default.sdksConfigurations,
        configuration = _SdkConfig.default.configuration;
      const jsonSchemaWithFieldsDynamicCalculation = configuration === null || configuration === void 0 ? void 0 : (_configuration$optInF = configuration.optInFeatures) === null || _configuration$optInF === void 0 ? void 0 : _configuration$optInF.jsonSchemaWithFieldsDynamicCalculation;
      const authCredentials = await this.getAllCredentials(sdksConfigurations, basicUsername, basicPassword);
      const sdkConfigs = _SdkConfig.default.sdksConfigurations;
      const sdkConfigsWithCred = mergeConfigWithCredentials(sdkConfigs, authCredentials);
      await (0, _sdkGenerator.generateSdksForJutro)({
        dryRun,
        sdkConfigs: sdkConfigsWithCred,
        outputPath: outputPath || output,
        jsonSchemaWithFieldsDynamicCalculation,
        jutroUtilsForDigitalSdkConfig: configuration === null || configuration === void 0 ? void 0 : configuration.jutroUtilsForDigitalSdkConfig
      });
    }
  }]);
  return JutroSdkCli;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(JutroSdkCli, "description", 'Generates Jutro SDK libraries');
(0, _defineProperty2.default)(JutroSdkCli, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  output: _flagsInstanceProperty2(_command).string({
    description: '(DEPRECATED - use outputPath) Output path for generated product API'
  }),
  outputPath: _flagsInstanceProperty2(_command).string({
    char: 'o',
    description: 'Output path for generated product API'
  }),
  dryRun: _flagsInstanceProperty2(_command).boolean({
    char: 'd',
    description: 'Skip the copying step',
    hidden: true
  }),
  configPath: _flagsInstanceProperty2(_command).string({
    description: 'Path to config',
    hidden: true
  }),
  basicUsername: _flagsInstanceProperty2(_command).string({
    description: 'username to use for all API calls with basic auth',
    hidden: true
  }),
  basicPassword: _flagsInstanceProperty2(_command).string({
    description: 'password to use for all API calls with basic auth',
    hidden: true
  })
});
const mergeConfigWithCredentials = (sdkConfig, credentials) => sdkConfig.reduce((acc, config) => [...acc, {
  name: config.name,
  targetUrl: config.targetUrl,
  target: config.target,
  authCredentials: credentials[config.targetUrl],
  ...(config.pcProducts ? {
    pcProducts: config.pcProducts
  } : null),
  ...(config.disableSchemaGeneration ? {
    disableSchemaGeneration: config.disableSchemaGeneration
  } : null)
}], []);
exports.mergeConfigWithCredentials = mergeConfigWithCredentials;