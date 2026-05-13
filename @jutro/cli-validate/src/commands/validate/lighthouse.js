"use strict";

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
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _lighthouseGenerator = require("../../operations/lighthouseGenerator");
var _prompts = require("../../prompts");
var _validators = require("../../validators");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let GenerateLighthouseReport = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GenerateLighthouseReport, _BaseCommand);
  var _super = _createSuper(GenerateLighthouseReport);
  function GenerateLighthouseReport() {
    (0, _classCallCheck2.default)(this, GenerateLighthouseReport);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(GenerateLighthouseReport, [{
    key: "promptArguments",
    value: async function promptArguments() {
      const _this$parse = this.parse(GenerateLighthouseReport),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        urlFlag = _this$parse$flags.url,
        config = _this$parse$flags.config,
        outputFlag = _this$parse$flags.output,
        outputDirFlag = _this$parse$flags.outputDir,
        loginScriptPath = _this$parse$flags.loginScriptPath,
        username = _this$parse$flags.username,
        password = _this$parse$flags.password;
      const url = await _cliCommon.BaseCommand.validateFlag(urlFlag, _validators.validateUrl, _prompts.applicationUrlPrompt);
      const outputDir = await _cliCommon.BaseCommand.validateFlag(outputDirFlag, _cliCommon.validatePath, _prompts.lighthouseOutputDirectoryPrompt);
      return {
        url,
        config,
        output: outputFlag === null || outputFlag === void 0 ? void 0 : outputFlag.split(',').map(o => o),
        outputDir,
        loginScriptPath,
        username,
        password
      };
    }
  }, {
    key: "run",
    value: async function run() {
      const _await$this$promptArg = await this.promptArguments(),
        url = _await$this$promptArg.url,
        config = _await$this$promptArg.config,
        output = _await$this$promptArg.output,
        outputDir = _await$this$promptArg.outputDir,
        loginScriptPath = _await$this$promptArg.loginScriptPath,
        username = _await$this$promptArg.username,
        password = _await$this$promptArg.password;
      await (0, _lighthouseGenerator.lighthouseGenerator)(url, config, output, outputDir, loginScriptPath, username, password);
    }
  }]);
  return GenerateLighthouseReport;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GenerateLighthouseReport, "description", 'Generates a lighthouse report');
(0, _defineProperty2.default)(GenerateLighthouseReport, "examples", ["$ <%- config.bin %> validate:lighthouse"]);
(0, _defineProperty2.default)(GenerateLighthouseReport, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  url: _flagsInstanceProperty2(_command).string({
    char: 'u',
    description: 'Application url'
  }),
  config: _flagsInstanceProperty2(_command).string({
    char: 'c',
    description: 'Custom config file path'
  }),
  output: _flagsInstanceProperty2(_command).string({
    char: 'm',
    description: 'Report output modes to be generated'
  }),
  outputDir: _flagsInstanceProperty2(_command).string({
    char: 'o',
    description: 'Output folder for the lighthouse report'
  }),
  loginScriptPath: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Path for the login script to be executed'
  }),
  username: _flagsInstanceProperty2(_command).string({
    char: 'l',
    description: 'Username to be used in the login script'
  }),
  password: _flagsInstanceProperty2(_command).string({
    char: 's',
    description: 'Password to be used in the login script'
  })
});