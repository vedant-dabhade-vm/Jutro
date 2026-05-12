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
var _flatMap = _interopRequireDefault(require("lodash/flatMap"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _processPaths = _interopRequireDefault(require("../../operations/processPaths"));
var _ValidateFolders;
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateFolders = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateFolders, _BaseCommand);
  var _super = _createSuper(ValidateFolders);
  function ValidateFolders() {
    (0, _classCallCheck2.default)(this, ValidateFolders);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(ValidateFolders, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(ValidateFolders),
        commandFlags = (0, _flags.default)(_this$parse);
      (0, _cliCommon.logYellowAnnouncement)(ValidateFolders.beginningMessage);
      const errors = (0, _flatMap.default)(commandFlags['custom-packages'] ? _cliCommon.customPackageFolderStructure : _cliCommon.folderStructure, ValidateFolders.processFunction);
      if (!(0, _isEmpty.default)(errors)) {
        ValidateFolders.logAllErrors(errors);
        this.exit(1);
      }
      (0, _cliCommon.logGreenAnnouncement)(ValidateFolders.successMessage);
    }
  }]);
  return ValidateFolders;
}(_cliCommon.BaseCommand);
_ValidateFolders = ValidateFolders;
(0, _defineProperty2.default)(ValidateFolders, "description", 'Validates your Jutro app folder structure and files');
(0, _defineProperty2.default)(ValidateFolders, "examples", ["$ <%- config.bin %> validate:folders"]);
(0, _defineProperty2.default)(ValidateFolders, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  'custom-packages': _flagsInstanceProperty2(_command).boolean({
    char: 'c',
    description: 'Verify a customPackages folder structure'
  })
});
(0, _defineProperty2.default)(ValidateFolders, "beginningMessage", 'Beginning validation of folders and files');
(0, _defineProperty2.default)(ValidateFolders, "successMessage", 'Folder structure validation check PASSED.');
(0, _defineProperty2.default)(ValidateFolders, "errorMessage", 'Folder structure validation check FAILED.');
(0, _defineProperty2.default)(ValidateFolders, "processFunction", item => (0, _processPaths.default)(item));
(0, _defineProperty2.default)(ValidateFolders, "logAllErrors", errors => {
  errors.forEach(_cliCommon.logRed);
  (0, _cliCommon.logRedAnnouncement)(_ValidateFolders.errorMessage);
});