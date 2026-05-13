"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _assertThisInitialized2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/assertThisInitialized"));
var _set2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/set"));
var _get2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/get"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _path = require("path");
var _internal = require("@digitalsdk/internal");
var _cliCommon = require("@jutro/cli-common");
var _defaultConfig = _interopRequireDefault(require("./defaultConfig.json"));
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let SdkConfig = function (_Config) {
  (0, _inherits2.default)(SdkConfig, _Config);
  var _super = _createSuper(SdkConfig);
  function SdkConfig() {
    var _this;
    (0, _classCallCheck2.default)(this, SdkConfig);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call(this, ...args);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "resetUpdatedConfig", true);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "defaultConfig", _defaultConfig.default);
    return _this;
  }
  (0, _createClass2.default)(SdkConfig, [{
    key: "init",
    value: function init(configDir) {
      const configPath = (0, _path.join)(configDir, 'sdk-generator');
      console.log("Using configuration file located at: ".concat(configPath));
      (0, _get2.default)((0, _getPrototypeOf2.default)(SdkConfig.prototype), "init", this).call(this, configPath, undefined);
    }
  }, {
    key: "configuration",
    get: function () {
      return (0, _get2.default)((0, _getPrototypeOf2.default)(SdkConfig.prototype), "configuration", this);
    },
    set: function (value) {
      (0, _set2.default)((0, _getPrototypeOf2.default)(SdkConfig.prototype), "configuration", value, this, true);
    }
  }, {
    key: "configPath",
    get: function () {
      return (0, _get2.default)((0, _getPrototypeOf2.default)(SdkConfig.prototype), "configPath", this);
    }
  }, {
    key: "sdksConfigurations",
    get: function () {
      return this.configuration.generators;
    },
    set: function (configurations) {
      (0, _get2.default)((0, _getPrototypeOf2.default)(SdkConfig.prototype), "configuration", this).generators = configurations;
    }
  }, {
    key: "isValidConfig",
    value: function isValidConfig(userConfig) {
      let isValidGeneratorsConfig = true;
      userConfig.generators.forEach(generator => {
        if ((0, _isEmpty.default)(generator.name)) {
          (0, _cliCommon.logWarn)("Invalid configuration, target name is invalid: ".concat(generator.name));
          isValidGeneratorsConfig = false;
        }
        if (!(generator.target in _internal.Target)) {
          (0, _cliCommon.logWarn)("Invalid configuration, target is invalid: ".concat(generator.target));
          isValidGeneratorsConfig = false;
        }
        if ((0, _isEmpty.default)(generator.targetUrl)) {
          (0, _cliCommon.logWarn)('Invalid configuration, no target URL provided');
          isValidGeneratorsConfig = false;
        }
      });
      if (!isValidGeneratorsConfig) {
        (0, _cliCommon.logError)("Something is wrong with your configuration file at ".concat(this.configPath, ", please refer to the documentation for more information"));
        return false;
      }
      return true;
    }
  }]);
  return SdkConfig;
}(_cliCommon.Config);
var _default = exports.default = new SdkConfig();