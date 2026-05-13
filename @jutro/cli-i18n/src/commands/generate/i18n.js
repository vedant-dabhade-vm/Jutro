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
var _fsExtra = require("fs-extra");
var _path = require("path");
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
var _typesCli = require("@jutro/types-cli");
var _commonI18nFlags = require("../../commonI18nFlags");
var _editorTranslations = require("../../operations/editorTranslations");
var _extractMessagesJsx = require("../../operations/extractMessagesJsx");
var _extractMetadataMessages = require("../../operations/extractMetadataMessages");
var _mergeBizCompTranslations = require("../../operations/mergeBizCompTranslations");
var _mergeTranslations = require("../../operations/mergeTranslations");
var _pseudolizeFileContent = require("../../operations/pseudolizeFileContent");
var _storedEditorProject;
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
const storedEditorProject = () => (0, _fsExtra.readJsonSync)((0, _path.join)('.', 'editorProject.json'), {
  throws: false
});
let TranslateI18nMessages = exports.default = function (_BaseCommand) {
  (0, _inherits2.default)(TranslateI18nMessages, _BaseCommand);
  var _super = _createSuper(TranslateI18nMessages);
  function TranslateI18nMessages() {
    (0, _classCallCheck2.default)(this, TranslateI18nMessages);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(TranslateI18nMessages, [{
    key: "run",
    value: async function run() {
      const _this$parse = this.parse(TranslateI18nMessages),
        _this$parse$flags = (0, _flags.default)(_this$parse),
        metadataMessageOutputDir = _this$parse$flags.metadataMessageOutputDir,
        jsxMessageOutputPath = _this$parse$flags.jsxMessageOutputPath,
        metadataFileNamePattern = _this$parse$flags.metadataFileNamePattern,
        jsxFileNamePattern = _this$parse$flags.jsxFileNamePattern,
        messagesFileNamePattern = _this$parse$flags.messagesFileNamePattern,
        fileNameIgnorePattern = _this$parse$flags.fileNameIgnorePattern,
        translationOutputDir = _this$parse$flags.translationOutputDir,
        mergeBizCompOutputDir = _this$parse$flags.mergeBizCompOutputDir,
        languageOutputFileName = _this$parse$flags.languageOutputFileName,
        pseudoType = _this$parse$flags.pseudoType,
        pseudoOutputFileName = _this$parse$flags.pseudoOutputFileName,
        editorProjectId = _this$parse$flags.editorProjectId,
        editorMessageOutputPath = _this$parse$flags.editorMessageOutputPath;
      const globIgnores = fileNameIgnorePattern.split(',').filter(pattern => !!pattern);
      const generatedTranslationFilePath = (0, _path.join)(translationOutputDir, languageOutputFileName);
      try {
        await (0, _extractMessagesJsx.extractMessagesJsx)({
          fileNamePattern: jsxFileNamePattern,
          outputFilePath: jsxMessageOutputPath,
          globIgnorePatterns: globIgnores
        });
        if (editorProjectId) {
          try {
            (0, _cliCommon.logGreen)("Generating i18n translations for editor project: ".concat(editorProjectId));
            await (0, _editorTranslations.generateEditorTranslations)(editorProjectId, editorMessageOutputPath);
            await (0, _editorTranslations.mergeEditorTranslations)(jsxMessageOutputPath, editorMessageOutputPath);
          } catch (error) {
            (0, _cliCommon.logError)("".concat(error));
          }
        }
        (0, _extractMetadataMessages.extractMetadataMessages)({
          filenamePattern: metadataFileNamePattern,
          outputDir: metadataMessageOutputDir,
          globIgnores
        });
        (0, _mergeTranslations.mergeTranslations)({
          filenamePattern: messagesFileNamePattern,
          outputPath: generatedTranslationFilePath
        });
        (0, _mergeBizCompTranslations.mergeBizCompTranslations)({
          outputDir: mergeBizCompOutputDir
        });
        (0, _pseudolizeFileContent.pseudolizeFileContent)(generatedTranslationFilePath, pseudoType, (0, _path.join)(translationOutputDir, pseudoOutputFileName));
      } catch (error) {
        (0, _cliCommon.logError)("Generating Translations Failed: ".concat(error));
        this.exit(1);
      }
    }
  }]);
  return TranslateI18nMessages;
}(_cliCommon.BaseCommand);
(0, _defineProperty2.default)(TranslateI18nMessages, "description", 'Generates i18n translations');
(0, _defineProperty2.default)(TranslateI18nMessages, "examples", ["$ <%- config.bin %> generate:i18n"]);
(0, _defineProperty2.default)(TranslateI18nMessages, "flags", {
  ..._commonI18nFlags.commonFlags,
  metadataMessageOutputDir: _flagsInstanceProperty2(_command).string({
    description: 'Defines the output directory for the extracted metadata messages',
    default: 'i18n'
  }),
  jsxMessageOutputPath: _flagsInstanceProperty2(_command).string({
    description: 'Defines the output directory for the extracted jsx messages',
    default: 'i18n/src/js-jsx-strings.json'
  }),
  messagesFileNamePattern: _flagsInstanceProperty2(_command).string({
    description: 'Defines where the extracted messages have been stored',
    default: 'i18n/src/**/*.json'
  }),
  mergeBizCompOutputDir: _flagsInstanceProperty2(_command).string({
    description: 'Defines the output filename of merged translations',
    default: 'i18n/biz-comp-translations'
  }),
  languageOutputFileName: _flagsInstanceProperty2(_command).string({
    char: 'l',
    default: 'lang.json',
    description: 'Defines the language output file template'
  }),
  pseudoType: _flagsInstanceProperty2(_command).enum({
    char: 'p',
    options: ['expansion', 'sherlock', 'both'],
    parse: input => input.toUpperCase(),
    default: _typesCli.PseudoTypesEnum.Sherlock,
    description: "Defines the pseudo type to use. Can be one of ['expansion', 'sherlock', 'both']"
  }),
  pseudoOutputFileName: _flagsInstanceProperty2(_command).string({
    default: 'yy.json',
    description: 'Defines the output file name template'
  }),
  editorProjectId: _flagsInstanceProperty2(_command).string({
    description: 'Defines the editor project ID and enables editor i18n translations',
    default: (_storedEditorProject = storedEditorProject()) === null || _storedEditorProject === void 0 ? void 0 : _storedEditorProject.projectId
  }),
  editorMessageOutputPath: _flagsInstanceProperty2(_command).string({
    description: 'Defines the output directory for the extracted editor messages',
    default: 'i18n/editorTranslations.json'
  })
});