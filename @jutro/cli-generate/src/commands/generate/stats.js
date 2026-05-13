"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _uniq = _interopRequireDefault(require("lodash/uniq"));
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _stats = require("../../operations/stats");
var _reportGenerationConfig = _interopRequireDefault(require("../../operations/stats/report-generation-config.json"));
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
const commandName = 'generate:stats';
let GenerateJutroStatsReport = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GenerateJutroStatsReport, _BaseCommand);
  var _super = _createSuper(GenerateJutroStatsReport);
  function GenerateJutroStatsReport() {
    (0, _classCallCheck2.default)(this, GenerateJutroStatsReport);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(GenerateJutroStatsReport, [{
    key: "promptArguments",
    value: async function promptArguments() {
      const _this$parse = this.parse(GenerateJutroStatsReport),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        modulesPathFlag = _this$parse$flags.modulesPath,
        reportPathFlag = _this$parse$flags.reportPath,
        featureStatsFileNamePattern = _this$parse$flags.featureStatsFileNamePattern,
        projectStatsFileNamePattern = _this$parse$flags.projectStatsFileNamePattern,
        metadataStatsFileNamePattern = _this$parse$flags.metadataStatsFileNamePattern,
        jsStatsFileNamePattern = _this$parse$flags.jsStatsFileNamePattern,
        ignorePatterns = _this$parse$flags.ignorePatterns;
      const modulesPathArray = modulesPathFlag.split(',');
      const uniqueModulePath = (0, _uniq.default)(modulesPathArray);
      const modulesPathValidated = await Promise.all(uniqueModulePath.map(async path => {
        const pathValue = await _cliCommon.BaseCommand.validateFlag(path, _cliCommon.validatePath, () => {
          process.exit(1);
        });
        return pathValue;
      }));
      const reportPath = await _cliCommon.BaseCommand.validateFlag(reportPathFlag, _cliCommon.validateWriteablePath, () => {
        process.exit(1);
      });
      return {
        reportPath,
        modulesPath: modulesPathValidated,
        featureStatsFileNamePattern,
        projectStatsFileNamePattern,
        metadataStatsFileNamePattern,
        jsStatsFileNamePattern,
        ignorePatterns
      };
    }
  }, {
    key: "run",
    value: async function run() {
      if (process.env.IS_PLATFORM_CLI) {
        (0, _cliCommon.logError)("command ".concat(commandName, " not found"));
        process.exit(1);
      }
      try {
        const config = await this.promptArguments();
        const moduleWiseApplicationDirectories = config.modulesPath.reduce((listOfDirectories, folderPath) => ({
          ...listOfDirectories,
          [(0, _path.basename)(folderPath)]: (0, _stats.listApplicationDirectories)(folderPath)
        }), {});
        const modulesList = Object.keys(moduleWiseApplicationDirectories);
        (0, _cliCommon.logGreen)("Starting Jutro stats collection for these modules [".concat(modulesList, "]"));
        await (0, _stats.startJutroStatsCollection)(config, moduleWiseApplicationDirectories);
        (0, _cliCommon.logSuccess)("Successfully generated stats in ".concat((0, _path.join)(config.reportPath, _reportGenerationConfig.default.targetDirectory)));
      } catch (error) {
        (0, _cliCommon.logError)("Error happened while generating Jutro stats for the application\nError is :- ".concat(error));
      }
    }
  }]);
  return GenerateJutroStatsReport;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GenerateJutroStatsReport, "description", 'Generates Jutro stats');
(0, _defineProperty2.default)(GenerateJutroStatsReport, "examples", ["$ <%- config.bin %> ".concat(commandName)]);
(0, _defineProperty2.default)(GenerateJutroStatsReport, "hidden", process.env.IS_PLATFORM_CLI === 'true');
(0, _defineProperty2.default)(GenerateJutroStatsReport, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  modulesPath: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Comma separated list of application/modules path',
    default: process.cwd()
  }),
  reportPath: _flagsInstanceProperty2(_command).string({
    char: 'r',
    description: 'Output path of the generated report folder',
    default: process.cwd()
  }),
  ignorePatterns: _flagsInstanceProperty2(_command).string({
    char: 'i',
    description: 'Files and folders to be ignored',
    default: _cliCommon.ignoreConsumersDefaultFiles.join(',')
  }),
  featureStatsFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'f',
    description: 'Files and folders to be included when generating feature statistics',
    default: '{**/.env,**/.env_deploy,**/.teamcity/*.kts,**/src/config/*.*,**/src/index.js}'
  }),
  projectStatsFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'e',
    description: 'Files and folders to include when generating feature statistics',
    default: '**/package.json'
  }),
  metadataStatsFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'm',
    description: 'Files and folders to include when generating feature statistics',
    default: '{**/*.{metadata,config}.json5,**/metadata/**/*.json5}'
  }),
  jsStatsFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'j',
    description: 'Files and folders to include when generating feature statistics',
    default: '**/*.{js,jsx,ts,tsx}'
  })
});