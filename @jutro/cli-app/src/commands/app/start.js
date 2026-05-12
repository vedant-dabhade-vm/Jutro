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
var _start = require("../../operations/start");
var _checkNodeVersion = require("../../utils/checkNodeVersion");
var _env = require("../../utils/env");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let AppStart = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(AppStart, _BaseCommand);
  var _super = _createSuper(AppStart);
  function AppStart() {
    (0, _classCallCheck2.default)(this, AppStart);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(AppStart, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(AppStart),
        commandFlags = (0, _flags.default)(_this$parse);
      if (commandFlags.verify && !(0, _cliCommon.checkAppInstallation)()) {
        this.exit(1);
      }
      (0, _checkNodeVersion.checkNodeVersion)();
      const mode = commandFlags.mode;
      await (0, _start.start)({
        mode
      });
    }
  }]);
  return AppStart;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(AppStart, "description", 'Build and start a Jutro application');
(0, _defineProperty2.default)(AppStart, "examples", ["$ <%- config.bin %> app:start"]);
(0, _defineProperty2.default)(AppStart, "strict", false);
(0, _defineProperty2.default)(AppStart, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  mode: _flagsInstanceProperty2(_command).string({
    char: 'm',
    description: "The environment to build and start",
    default: _env.DEVELOPMENT_ENV,
    options: [_env.DEVELOPMENT_ENV, _env.PRODUCTION_ENV]
  }),
  verify: _flagsInstanceProperty2(_command).boolean({
    allowNo: true,
    default: true,
    description: 'Verify app installation before starting it'
  })
});