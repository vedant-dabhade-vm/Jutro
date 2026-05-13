"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _inquirer = _interopRequireDefault(require("inquirer"));
var _isBoolean = _interopRequireDefault(require("lodash/isBoolean"));
var _command = _interopRequireWildcard(require("@oclif/command"));
var _CliCommonConfig = _interopRequireDefault(require("./config/CliCommonConfig"));
var _logging = require("./logging");
var _outputLogo = require("./outputLogo");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let BaseCommand = exports.default = function (_Command) {
  (0, _inherits2.default)(BaseCommand, _Command);
  var _super = _createSuper(BaseCommand);
  function BaseCommand() {
    (0, _classCallCheck2.default)(this, BaseCommand);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(BaseCommand, [{
    key: "init",
    value: async function init(configDir, cacheDir, extendedConfig) {
      const _this$parse = this.parse(BaseCommand),
        baseFlags = (0, _flags.default)(_this$parse);
      const reset = baseFlags.reset,
        clearCache = baseFlags.clearCache,
        cliInfo = baseFlags.cliInfo;
      _CliCommonConfig.default.init(configDir || this.config.configDir, cacheDir || this.config.cacheDir, extendedConfig);
      if (clearCache) {
        _CliCommonConfig.default.clearCache();
        process.exit(0);
      }
      if (reset) {
        (0, _logging.logYellow)("Your current config:\n".concat(JSON.stringify(_CliCommonConfig.default.configuration, null, 2)));
        const _await$inquirer$promp = await _inquirer.default.prompt([{
            name: 'proceedWithReset',
            message: 'Do you want to proceed resetting your config?',
            type: 'confirm',
            default: false
          }]),
          proceedWithReset = _await$inquirer$promp.proceedWithReset;
        if (proceedWithReset) {
          _CliCommonConfig.default.clearCache();
          _CliCommonConfig.default.clearConfig();
        }
        process.exit(0);
      }
      if (cliInfo) {
        _CliCommonConfig.default.cliInfo();
        process.exit(0);
      }
      (0, _outputLogo.outputLogo)();
    }
  }], [{
    key: "validateFlag",
    value: async function validateFlag(flagValue, validator, prompt) {
      if (flagValue) {
        const validation = validator(flagValue);
        if (validation) {
          if ((0, _isBoolean.default)(validation)) {
            return flagValue;
          }
          (0, _logging.logYellow)(validation);
        }
      }
      return prompt();
    }
  }]);
  return BaseCommand;
}(_command.default);
(0, _defineProperty2.default)(BaseCommand, "flags", {
  help: _flagsInstanceProperty2(_command).help(),
  reset: _flagsInstanceProperty2(_command).boolean({
    description: 'Reset config to default and clear cache'
  }),
  clearCache: _flagsInstanceProperty2(_command).boolean({
    description: 'Clear cache. Use this to log in as a different user'
  }),
  cliInfo: _flagsInstanceProperty2(_command).boolean({
    description: 'Information about config and cache file location'
  })
});
(0, _defineProperty2.default)(BaseCommand, "strict", false);