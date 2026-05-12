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
var _glob = require("glob");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _validateMetadata = require("../../operations/validateMetadata");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateMetadata = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateMetadata, _BaseCommand);
  var _super = _createSuper(ValidateMetadata);
  function ValidateMetadata() {
    (0, _classCallCheck2.default)(this, ValidateMetadata);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateMetadata, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(ValidateMetadata),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        fileNamePattern = _this$parse$flags.fileNamePattern,
        schemaPath = _this$parse$flags.schemaPath;
      (0, _cliCommon.logBlueBright)("Validating ".concat(fileNamePattern));
      (0, _cliCommon.logRaw)('');
      const metadataFiles = (0, _glob.sync)(fileNamePattern, {
        ignore: (0, _cliCommon.ignorePatterns)()
      });
      if ((0, _isEmpty.default)(metadataFiles)) {
        (0, _cliCommon.logError)("No metadata files are found for file name pattern ".concat(fileNamePattern));
        return;
      }
      const errors = (0, _validateMetadata.validateMetadata)(metadataFiles, schemaPath);
      if (!(0, _isEmpty.default)(errors)) {
        (0, _cliCommon.logRedAnnouncement)('The following issues with metadata were found:');
        errors.forEach(error => {
          if (error) {
            (0, _cliCommon.logRaw)('');
            (0, _cliCommon.logInverse)("".concat(error.file, ":"));
            error.errorMessages.forEach(line => (0, _cliCommon.logError)(line));
          }
        });
        this.exit(1);
      }
      (0, _cliCommon.logBlueBright)('All metadata files were successfully validated!');
    }
  }]);
  return ValidateMetadata;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateMetadata, "description", 'Validates the metadata');
(0, _defineProperty2.default)(ValidateMetadata, "examples", ["$ <%- config.bin %> validate:metadata"]);
(0, _defineProperty2.default)(ValidateMetadata, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  fileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'f',
    description: 'Specifies the pattern for matching metadata file names to be validated',
    default: (0, _path.join)('src', '**', '*.{metadata,config}.json5')
  }),
  schemaPath: _flagsInstanceProperty2(_command).string({
    char: 's',
    description: 'Specifies the path to the schema file used for validating metadata files'
  })
});