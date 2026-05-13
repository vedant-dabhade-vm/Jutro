"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _glob = require("glob");
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _validateDependencies = require("../../operations/validateDependencies");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateDependencies = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateDependencies, _BaseCommand);
  var _super = _createSuper(ValidateDependencies);
  function ValidateDependencies() {
    (0, _classCallCheck2.default)(this, ValidateDependencies);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateDependencies, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(ValidateDependencies),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        globIgnorePatterns = _this$parse$flags.globIgnorePatterns,
        packageFileNamePattern = _this$parse$flags.packageFileNamePattern;
      (0, _cliCommon.logGreen)('Beginning dependency validation.');
      const packageDirs = (0, _glob.sync)((0, _path.join)(process.cwd(), packageFileNamePattern), {
        ignore: globIgnorePatterns.split(',')
      }).map(packagePath => packagePath.replace('package.json', ''));
      if (!packageDirs.length) {
        (0, _cliCommon.logWarn)("No package.json found for file pattern: ".concat(packageFileNamePattern, "."));
      }
      for await (const packageDir of packageDirs) {
        await (0, _validateDependencies.validateDependencies)(packageDir);
      }
      (0, _cliCommon.logGreenAnnouncement)('Dependency validation has completed successfully.');
    }
  }]);
  return ValidateDependencies;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateDependencies, "description", 'Validates your package.json dependencies');
(0, _defineProperty2.default)(ValidateDependencies, "examples", ["$ <%- config.bin %> validate:dependencies"]);
(0, _defineProperty2.default)(ValidateDependencies, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  packageFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'the filename pattern for packages to be validated',
    default: (0, _path.join)('**', 'package.json')
  }),
  globIgnorePatterns: _flagsInstanceProperty2(_command).string({
    char: 'i',
    description: 'a comma separated list of ignore patterns used when detecting packages',
    default: (0, _cliCommon.ignorePatterns)().join(',')
  })
});