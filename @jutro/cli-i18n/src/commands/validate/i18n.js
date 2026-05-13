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
var _fs = _interopRequireDefault(require("fs"));
var _fsExtra = require("fs-extra");
var _os = _interopRequireDefault(require("os"));
var _path = _interopRequireWildcard(require("path"));
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _commonI18nFlags = require("../../commonI18nFlags");
var _compareFiles = require("../../operations/compareFiles");
var _extractMessagesJsx = require("../../operations/extractMessagesJsx");
var _extractMetadataMessages = require("../../operations/extractMetadataMessages");
var _mergeTranslations = require("../../operations/mergeTranslations");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let ValidateI18nMessages = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(ValidateI18nMessages, _BaseCommand);
  var _super = _createSuper(ValidateI18nMessages);
  function ValidateI18nMessages() {
    var _this;
    (0, _classCallCheck2.default)(this, ValidateI18nMessages);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call(this, ...args);
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "createTempPaths", _ref => {
      let tmpDir = _ref.tmpDir,
        fileNameIgnorePattern = _ref.fileNameIgnorePattern;
      return {
        metadataMessageOutputDir: _path.default.join(tmpDir, 'extracted'),
        jsxMessageOutputPath: _path.default.join(tmpDir, 'extracted/js-jsx.strings.json'),
        messagesFileNamePattern: _path.default.join(tmpDir, 'extracted/**/*.json'),
        generatedOutput: _path.default.join(tmpDir, 'merged'),
        globIgnores: fileNameIgnorePattern.split(',').filter(pattern => !!pattern)
      };
    });
    (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), "extractMessagesAndCompare", async _ref2 => {
      let tmpDir = _ref2.tmpDir,
        metadataFileNamePattern = _ref2.metadataFileNamePattern,
        jsxFileNamePattern = _ref2.jsxFileNamePattern,
        fileNameIgnorePattern = _ref2.fileNameIgnorePattern,
        translationFileName = _ref2.translationFileName,
        translationOutputDir = _ref2.translationOutputDir;
      if (!(0, _fsExtra.existsSync)((0, _path.join)(translationOutputDir, translationFileName))) {
        const noFileFoundMessage = "No translation file named ".concat(translationFileName, " could be found in ").concat(translationOutputDir, ".");
        (0, _cliCommon.logError)(noFileFoundMessage);
        throw Error(noFileFoundMessage);
      }
      const _this$createTempPaths = _this.createTempPaths({
          tmpDir,
          fileNameIgnorePattern
        }),
        metadataMessageOutputDir = _this$createTempPaths.metadataMessageOutputDir,
        jsxMessageOutputPath = _this$createTempPaths.jsxMessageOutputPath,
        messagesFileNamePattern = _this$createTempPaths.messagesFileNamePattern,
        generatedOutput = _this$createTempPaths.generatedOutput,
        globIgnores = _this$createTempPaths.globIgnores;
      const generatedTranslationPath = (0, _path.join)(generatedOutput, 'lang.json');
      await (0, _extractMessagesJsx.extractMessagesJsx)({
        fileNamePattern: jsxFileNamePattern,
        outputFilePath: jsxMessageOutputPath,
        globIgnorePatterns: globIgnores
      });
      (0, _extractMetadataMessages.extractMetadataMessages)({
        filenamePattern: metadataFileNamePattern,
        outputDir: metadataMessageOutputDir,
        globIgnores
      });
      (0, _mergeTranslations.mergeTranslations)({
        filenamePattern: messagesFileNamePattern,
        outputPath: generatedTranslationPath
      });
      const areFilesTheSame = (0, _compareFiles.compareFiles)({
        generatedTranslationPath,
        committedTranslationPath: (0, _path.join)(translationOutputDir, translationFileName)
      });
      if (!areFilesTheSame) {
        const validationMessage = "The ".concat(translationFileName, " validation failed as its content is out of sync with lang.json. Did you forget to copy the translation changes from lang.json into ").concat(translationFileName, "?");
        (0, _cliCommon.logError)(validationMessage);
        throw new Error(validationMessage);
      }
    });
    return _this;
  }
  (0, _createClass2.default)(ValidateI18nMessages, [{
    key: "run",
    value: async function run() {
      const options = (0, _flags.default)(this.parse(ValidateI18nMessages));
      let tmpDir;
      try {
        tmpDir = _fs.default.mkdtempSync(_path.default.join(_os.default.tmpdir(), 'jutro-cli-messages-temp'));
        await this.extractMessagesAndCompare({
          tmpDir,
          ...options
        });
      } catch (error) {
        (0, _cliCommon.logError)('Validate Translations Failed. Check the details above.');
        this.exit(1);
      } finally {
        try {
          if (tmpDir) {
            _fs.default.rmSync(tmpDir, {
              recursive: true
            });
          }
        } catch (e) {
          (0, _cliCommon.logError)("Could not remove temporary folder ".concat(tmpDir, ": ").concat(e));
        }
      }
    }
  }]);
  return ValidateI18nMessages;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(ValidateI18nMessages, "description", 'Verifies i18n translations');
(0, _defineProperty2.default)(ValidateI18nMessages, "examples", ["$ <%- config.bin %> validate:i18n"]);
(0, _defineProperty2.default)(ValidateI18nMessages, "flags", {
  ..._commonI18nFlags.commonFlags,
  translationFileName: _flagsInstanceProperty2(_command).string({
    description: 'Translation file to be checked against lang.json',
    default: 'en.json'
  })
});