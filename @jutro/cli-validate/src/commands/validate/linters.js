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
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateLinters = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateLinters, _BaseCommand);
  var _super = _createSuper(ValidateLinters);
  function ValidateLinters() {
    (0, _classCallCheck2.default)(this, ValidateLinters);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateLinters, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(ValidateLinters),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        eslintFlags = _this$parse$flags.eslintFlags,
        eslintMetadataFlags = _this$parse$flags.eslintMetadataFlags,
        stylelintFlags = _this$parse$flags.stylelintFlags,
        prettierFlags = _this$parse$flags.prettierFlags;
      if (!(0, _cliCommon.checkAppInstallation)()) {
        this.exit(1);
      }
      const linters = [{
        command: 'eslint',
        additionalInfo: '(js components)',
        options: eslintFlags
      }, {
        command: 'eslint',
        additionalInfo: '(metadata components)',
        options: eslintMetadataFlags
      }, {
        command: 'stylelint',
        options: stylelintFlags
      }, {
        command: 'prettier',
        options: prettierFlags
      }];
      const exitCode = (0, _cliCommon.runLinters)(linters);
      if (exitCode) {
        this.exit(exitCode);
      }
    }
  }]);
  return ValidateLinters;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateLinters, "description", 'Runs all linters');
(0, _defineProperty2.default)(ValidateLinters, "examples", ["$ <%- config.bin %> validate:linters"]);
(0, _defineProperty2.default)(ValidateLinters, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  eslintFlags: _flagsInstanceProperty2(_command).string({
    char: 'e',
    description: 'eslint flags',
    default: '"**/*.{ts,tsx,js,jsx}"'
  }),
  eslintMetadataFlags: _flagsInstanceProperty2(_command).string({
    char: 'm',
    description: 'eslint metadata flags',
    default: '"**/*.json5" --parser jsonc-eslint-parser --no-error-on-unmatched-pattern'
  }),
  stylelintFlags: _flagsInstanceProperty2(_command).string({
    char: 's',
    description: 'stylelint flags',
    default: '"**/*.{scss, css}"'
  }),
  prettierFlags: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'prettier flags',
    default: "--check \"".concat(_cliCommon.ALL_FILES_PATTERN, "\"")
  })
});