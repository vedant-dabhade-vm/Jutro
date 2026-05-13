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
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _generateBuildInfo = require("../../operations/generateBuildInfo");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let GenerateBuildInfoCommand = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GenerateBuildInfoCommand, _BaseCommand);
  var _super = _createSuper(GenerateBuildInfoCommand);
  function GenerateBuildInfoCommand() {
    (0, _classCallCheck2.default)(this, GenerateBuildInfoCommand);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(GenerateBuildInfoCommand, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(GenerateBuildInfoCommand),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        outputDir = _this$parse$flags.outputDir,
        outputFile = _this$parse$flags.outputFile,
        packageDir = _this$parse$flags.packageDir,
        buildValues = _this$parse$flags.buildValues;
      await (0, _generateBuildInfo.generateBuildInfo)({
        outputDir,
        outputFile,
        packageDir,
        buildValues
      });
    }
  }]);
  return GenerateBuildInfoCommand;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GenerateBuildInfoCommand, "description", 'Generate build information for the application to a JSON file which can be served as a static asset');
(0, _defineProperty2.default)(GenerateBuildInfoCommand, "examples", ["$ <%- config.bin %> generate:buildInfo"]);
(0, _defineProperty2.default)(GenerateBuildInfoCommand, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  outputDir: _flagsInstanceProperty2(_command).string({
    char: 'd',
    description: 'Application directory to write build info file to',
    default: "".concat((0, _path.join)(_process.default.cwd(), 'src/assets'))
  }),
  outputFile: _flagsInstanceProperty2(_command).string({
    char: 'f',
    description: 'Name of the file to write build info to (omit extension)',
    default: 'build'
  }),
  packageDir: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Directory containing application package.json file',
    default: "".concat((0, _path.join)(_process.default.cwd(), './'))
  }),
  buildValues: _flagsInstanceProperty2(_command).string({
    char: 'b',
    description: 'Custom build value in the form "NAME:VALUE NAME2:VALUE2 ..."',
    default: ''
  })
});