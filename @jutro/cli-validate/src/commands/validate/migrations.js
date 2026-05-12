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
var _validateMigrations = require("../../operations/validateMigrations");
var _prompts = require("../../prompts");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateMigrations = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateMigrations, _BaseCommand);
  var _super = _createSuper(ValidateMigrations);
  function ValidateMigrations() {
    (0, _classCallCheck2.default)(this, ValidateMigrations);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateMigrations, [{
    key: "promptArguments",
    value: async function promptArguments() {
      const _this$parse = this.parse(ValidateMigrations),
        migrationsDirFlag = (0, _flags.default)(_this$parse).migrationsDir;
      const migrationsDir = await _cliCommon.BaseCommand.validateFlag(migrationsDirFlag, _cliCommon.validatePath, _prompts.migrationsDirectoryPrompt);
      return {
        migrationsDir
      };
    }
  }, {
    key: "run",
    value: async function run() {
      const _await$this$promptArg = await this.promptArguments(),
        migrationsDir = _await$this$promptArg.migrationsDir;
      (0, _cliCommon.logGreen)('Starting Migration Validation');
      try {
        (0, _validateMigrations.validateMigrations)(migrationsDir);
        (0, _cliCommon.logSuccess)('Migration Validation completed successfully');
      } catch (err) {
        if (err instanceof Error) {
          (0, _cliCommon.logError)("Migration Validation Failed: ".concat(err.message));
        }
        this.exit(1);
      }
    }
  }]);
  return ValidateMigrations;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateMigrations, "description", 'Validates migration scripts');
(0, _defineProperty2.default)(ValidateMigrations, "examples", ["$ <%- config.bin %> validate:migrations"]);
(0, _defineProperty2.default)(ValidateMigrations, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  migrationsDir: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Defines the path to validate migrations'
  })
});