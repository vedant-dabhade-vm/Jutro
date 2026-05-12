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
var _generateChangelog = require("../../operations/generate-changelog");
var _prompts = require("../../prompts");
var _validators = require("../../validators");
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let GenerateChangeLogCommand = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(GenerateChangeLogCommand, _BaseCommand);
  var _super = _createSuper(GenerateChangeLogCommand);
  function GenerateChangeLogCommand() {
    (0, _classCallCheck2.default)(this, GenerateChangeLogCommand);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(GenerateChangeLogCommand, [{
    key: "promptArguments",
    value: async function promptArguments() {
      const _this$parse = this.parse(GenerateChangeLogCommand),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        currentDir = _this$parse$flags.workDir,
        currentVersion = _this$parse$flags.forVersion,
        scopesToIgnore = _this$parse$flags.ignoredScopes,
        issuePrefixesToInclude = _this$parse$flags.issuePrefixes,
        forAllTags = _this$parse$flags.forAllTags;
      const workDir = await _cliCommon.BaseCommand.validateFlag(currentDir, _cliCommon.validatePath, _prompts.workDirectoryPrompt);
      const forVersion = await _cliCommon.BaseCommand.validateFlag(currentVersion, _cliCommon.validateVersion, _prompts.versionPrompt);
      const ignoredScopes = await _cliCommon.BaseCommand.validateFlag(scopesToIgnore, _validators.validateIgnoredScopes, _prompts.ignoredScopePrompt);
      const issuePrefixes = await _cliCommon.BaseCommand.validateFlag(issuePrefixesToInclude, _validators.validateIgnoredScopes, _prompts.issuePrefixesPrompt);
      return {
        workDir,
        forVersion,
        ignoredScopes,
        issuePrefixes,
        forAllTags
      };
    }
  }, {
    key: "run",
    value: async function run() {
      const _await$this$promptArg = await this.promptArguments(),
        workDir = _await$this$promptArg.workDir,
        forVersion = _await$this$promptArg.forVersion,
        ignoredScopes = _await$this$promptArg.ignoredScopes,
        issuePrefixes = _await$this$promptArg.issuePrefixes,
        forAllTagsFlag = _await$this$promptArg.forAllTags;
      const forAllTags = forAllTagsFlag !== null && forAllTagsFlag !== void 0 ? forAllTagsFlag : await (0, _prompts.forAllTagsPrompt)();
      await (0, _generateChangelog.generateChangeLog)({
        workDir,
        forVersion,
        ignoredScopes: GenerateChangeLogCommand.splitByComma(ignoredScopes),
        issuePrefixes: GenerateChangeLogCommand.splitByComma(issuePrefixes),
        forAllTags
      });
    }
  }], [{
    key: "splitByComma",
    value: function splitByComma(value) {
      if (value && value !== 'Default' && value !== 'None') {
        return value.split(',');
      }
      return [];
    }
  }]);
  return GenerateChangeLogCommand;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(GenerateChangeLogCommand, "description", 'Generates the changelog for git repository');
(0, _defineProperty2.default)(GenerateChangeLogCommand, "examples", ["$ <%- config.bin %> generate:changelog"]);
(0, _defineProperty2.default)(GenerateChangeLogCommand, "flags", {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  workDir: _flagsInstanceProperty2(_command).string({
    char: 'd',
    description: 'Working directory with git repository root'
  }),
  forVersion: _flagsInstanceProperty2(_command).string({
    char: 'v',
    description: 'Version corresponding to changelog; by default it takes version from package.json file in current working directory'
  }),
  ignoredScopes: _flagsInstanceProperty2(_command).string({
    char: 's',
    description: 'Comma separated scopes; ignore commits that start with `<type>(<scope>)`'
  }),
  issuePrefixes: _flagsInstanceProperty2(_command).string({
    char: 'p',
    description: 'Comma separated prefixes; jira issue prefixes (like `JUT-`)'
  }),
  forAllTags: _flagsInstanceProperty2(_command).boolean({
    char: 'a',
    description: 'Flag to generate changelog of all git tags'
  })
});