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
var _upperFirst = _interopRequireDefault(require("lodash/upperFirst"));
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _applyNewPageCodemods = require("../../operations/applyNewPageCodemods");
var _generator = _interopRequireDefault(require("../../operations/generator"));
var _includeDependencies = require("../../operations/includeDependencies");
var _prompts = require("../../prompts");
var _validators = require("../../validators");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let GeneratePage = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GeneratePage, _BaseCommand);
  var _super = _createSuper(GeneratePage);
  function GeneratePage() {
    (0, _classCallCheck2.default)(this, GeneratePage);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(GeneratePage, [{
    key: "promptArguments",
    value: async function promptArguments() {
      const _this$parse = this.parse(GeneratePage),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        nameFlag = _this$parse$flags.name,
        pathFlag = _this$parse$flags.path,
        pathToComponentMapFlag = _this$parse$flags.pathToComponentMap,
        pathToAppRoutesFlag = _this$parse$flags.pathToAppRoutes,
        pageTypeFlag = _this$parse$flags.pageType;
      const name = await _cliCommon.BaseCommand.validateFlag(nameFlag, _validators.validateName, _prompts.pageNamePrompt);
      const path = await _cliCommon.BaseCommand.validateFlag(pathFlag, _cliCommon.validatePath, _prompts.pagePathPrompt);
      const pathToComponentMap = await _cliCommon.BaseCommand.validateFlag(pathToComponentMapFlag, _cliCommon.validatePath, _prompts.pathToComponentMapPrompt);
      const pathToAppRoutes = await _cliCommon.BaseCommand.validateFlag(pathToAppRoutesFlag, _cliCommon.validatePath, _prompts.pathToAppRoutesPrompt);
      const pageType = await _cliCommon.BaseCommand.validateFlag(pageTypeFlag, _cliCommon.validatePath, _prompts.pageTypePrompt);
      return {
        name,
        path,
        pathToComponentMap,
        pathToAppRoutes,
        pageType
      };
    }
  }, {
    key: "run",
    value: async function run() {
      const _await$this$promptArg = await this.promptArguments(),
        name = _await$this$promptArg.name,
        path = _await$this$promptArg.path,
        pathToComponentMap = _await$this$promptArg.pathToComponentMap,
        pathToAppRoutes = _await$this$promptArg.pathToAppRoutes,
        pageType = _await$this$promptArg.pageType;
      const pageName = (0, _upperFirst.default)(pageType === 'wizard' ? "".concat(name, "Wizard") : name);
      try {
        (0, _generator.default)(pageType, {
          name: pageName,
          outputdir: path
        });
        (0, _applyNewPageCodemods.applyNewPageCodemods)({
          pageName,
          path,
          pathToComponentMap,
          pathToAppRoutes
        });
        await (0, _includeDependencies.includeDependencies)(pageType);
        (0, _cliCommon.runLinters)([{
          command: 'prettier',
          options: "--write ".concat((0, _path.join)(path, pageName))
        }]);
      } catch (err) {
        if (err instanceof Error) {
          (0, _cliCommon.logError)("Generating page failed: ".concat(err.message));
        }
        this.exit(1);
      }
    }
  }]);
  return GeneratePage;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GeneratePage, "description", 'Generates a Jutro page');
(0, _defineProperty2.default)(GeneratePage, "examples", ["$ <%- config.bin %> generate:page"]);
(0, _defineProperty2.default)(GeneratePage, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  name: _flagsInstanceProperty2(_command).string({
    char: 'n',
    description: 'Name of the generated page'
  }),
  path: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Path of the destination folder for the generated page'
  }),
  pathToComponentMap: _flagsInstanceProperty2(_command).string({
    char: 'c',
    description: 'Relative path to the App level component map to enable auto setup e.g. App.js'
  }),
  pathToAppRoutes: _flagsInstanceProperty2(_command).string({
    char: 'r',
    description: 'Relative path to the App level routes to enable auto setup e.g. App.config.json5'
  }),
  pageType: _flagsInstanceProperty2(_command).string({
    char: 't',
    description: 'Type of component to generate [component, form, wizard]'
  })
});