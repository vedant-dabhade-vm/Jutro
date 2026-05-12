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
var _jest = require("jest");
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _createConfig = require("../../operations/createConfig");
var _checkNodeVersion = require("../../utils/checkNodeVersion");
var _env = require("../../utils/env");
var _AppTests;
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let AppTests = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(AppTests, _BaseCommand);
  var _super = _createSuper(AppTests);
  function AppTests() {
    (0, _classCallCheck2.default)(this, AppTests);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(AppTests, [{
    key: "run",
    value: async function run() {
      _process.default.env.BABEL_ENV = _process.default.env.BABEL_ENV || _env.TEST_ENV;
      _process.default.env.NODE_ENV = _process.default.env.NODE_ENV || _env.TEST_ENV;
      (0, _checkNodeVersion.checkNodeVersion)();
      const _this$parse = this.parse(AppTests),
        jestFlags = _this$parse.argv,
        _this$parse$flags = (0, _flags.default)(_this$parse),
        _this$parse$flags$jes = _this$parse$flags.jestConfigPath,
        jestConfigPath = _this$parse$flags$jes === void 0 ? (0, _path.join)(_process.default.cwd(), AppTests.jestConfigJs) : _this$parse$flags$jes,
        _this$parse$flags$ove = _this$parse$flags.overridesPath,
        overridesPath = _this$parse$flags$ove === void 0 ? (0, _path.join)(_process.default.cwd(), AppTests.overridesConfigJs) : _this$parse$flags$ove,
        verify = _this$parse$flags.verify;
      if (verify && !(0, _cliCommon.checkAppInstallation)()) {
        this.exit(1);
      }
      const pathToConfig = (0, _path.resolve)(_process.default.cwd(), jestConfigPath);
      const pathToOverrides = (0, _path.resolve)(_process.default.cwd(), overridesPath);
      const jestConfig = await (0, _createConfig.createConfig)(pathToConfig, pathToOverrides);
      jestFlags.push('--config', JSON.stringify(jestConfig));
      await (0, _jest.run)(jestFlags);
      return 1;
    }
  }]);
  return AppTests;
}(_cliCommon.BaseCommand);
_AppTests = AppTests;
(0, _defineProperty2.default)(AppTests, "description", 'Validates and executes all the tests');
(0, _defineProperty2.default)(AppTests, "examples", ["$ <%- config.bin %> app:tests"]);
(0, _defineProperty2.default)(AppTests, "jestConfigJs", 'jest.config.js');
(0, _defineProperty2.default)(AppTests, "overridesConfigJs", 'overrides.config.js');
(0, _defineProperty2.default)(AppTests, "strict", false);
(0, _defineProperty2.default)(AppTests, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  jestConfigPath: _flagsInstanceProperty2(_command).string({
    char: 'c',
    description: "The ".concat(_AppTests.jestConfigJs, " path")
  }),
  overridesPath: _flagsInstanceProperty2(_command).string({
    char: 'o',
    description: "The ".concat(_AppTests.overridesConfigJs, " path")
  }),
  verify: _flagsInstanceProperty2(_command).boolean({
    allowNo: true,
    default: true,
    description: 'Verify app installation before initiating the tests'
  })
});