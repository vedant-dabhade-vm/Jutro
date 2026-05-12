"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
require("core-js/modules/web.dom-collections.iterator.js");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _assertThisInitialized2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/assertThisInitialized"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _typesCli = require("@jutro/types-cli");
var _generator = _interopRequireDefault(require("../../operations/generator"));
var _includeDependencies = require("../../operations/includeDependencies");
var _prompts = require("../../prompts");
var _component = _interopRequireDefault(require("./component"));
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let GenerateWizardCommand = exports.default = function (_GenerateComponentCom) {
  (0, _inherits2.default)(GenerateWizardCommand, _GenerateComponentCom);
  var _super = _createSuper(GenerateWizardCommand);
  function GenerateWizardCommand() {
    var _this;
    (0, _classCallCheck2.default)(this, GenerateWizardCommand);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call(this, ...args);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "type", _typesCli.GeneratorTypesEnum.Wizard);
    return _this;
  }
  (0, _createClass2.default)(GenerateWizardCommand, [{
    key: "run",
    value: async function run() {
      const _await$this$promptArg = await this.promptArguments(_prompts.wizardNamePrompt),
        name = _await$this$promptArg.name,
        path = _await$this$promptArg.path;
      try {
        const capitalizedWizardName = "".concat(name, "Wizard");
        (0, _generator.default)(this.type, {
          name: capitalizedWizardName,
          outputdir: path
        });
        await (0, _includeDependencies.includeDependencies)(this.type);
        (0, _cliCommon.runLinters)([{
          command: 'prettier',
          options: "--write ".concat((0, _path.join)(path, capitalizedWizardName))
        }]);
      } catch (err) {
        if (err instanceof Error) {
          (0, _cliCommon.logError)("Generating ".concat(this.type, " failed: ").concat(err.message));
        }
        this.exit(1);
      }
    }
  }]);
  return GenerateWizardCommand;
}(_component.default);
(0, _defineProperty2.default)(GenerateWizardCommand, "description", 'Generates a Jutro wizard component');
(0, _defineProperty2.default)(GenerateWizardCommand, "examples", ["$ <%- config.bin %> generate:wizard"]);
(0, _defineProperty2.default)(GenerateWizardCommand, "flags", {
  ...(0, _flags.default)(_component.default),
  name: _flagsInstanceProperty2(_command).string({
    char: 'n',
    description: 'Name of the generated wizard'
  }),
  path: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Path of the destination folder for the generated wizard'
  })
});