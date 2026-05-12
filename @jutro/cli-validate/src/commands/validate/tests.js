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
var _child_process = require("child_process");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateTests = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateTests, _BaseCommand);
  var _super = _createSuper(ValidateTests);
  function ValidateTests() {
    (0, _classCallCheck2.default)(this, ValidateTests);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateTests, [{
    key: "executeTests",
    value: function executeTests(flagsToInclude) {
      try {
        (0, _child_process.execSync)("npm run jutro app:tests -- ".concat(flagsToInclude), {
          stdio: 'inherit'
        });
      } catch (err) {
        (0, _cliCommon.logError)('✗ Application has failed tests');
        this.exit(1);
      }
    }
  }, {
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(ValidateTests),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        jestHelp = _this$parse$flags.jestHelp,
        jestFlags = _this$parse$flags.jestFlags;
      (0, _cliCommon.logDeprecated)('jutro validate:tests', 'jutro app:tests', 'run app tests');
      if (!(0, _cliCommon.checkAppInstallation)()) {
        this.exit(1);
      }
      if (jestHelp) {
        this.executeTests('--help');
        this.exit();
      }
      this.executeTests(jestFlags);
      (0, _cliCommon.logSuccess)('✓ Tests executed successfully');
    }
  }]);
  return ValidateTests;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateTests, "description", 'Validates and executes all the tests');
(0, _defineProperty2.default)(ValidateTests, "examples", ["$ <%- config.bin %> validate:tests"]);
(0, _defineProperty2.default)(ValidateTests, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  jestFlags: _flagsInstanceProperty2(_command).string({
    char: 'j',
    description: 'Jest flags',
    default: '--passWithNoTests --watchAll=false'
  }),
  jestHelp: _flagsInstanceProperty2(_command).boolean({
    description: 'Jest help'
  })
});