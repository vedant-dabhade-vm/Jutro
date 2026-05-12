"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mergeEditorTranslations = exports.generateEditorTranslations = void 0;
var _fs = _interopRequireDefault(require("fs"));
var _semver = require("semver");
var _cli = require("@plasmicapp/cli");
var _cliCommon = require("@jutro/cli-common");
const generateEditorTranslations = async (editorProjectId, outputPath) => {
  try {
    var _plasmicConfig$i18n, _plasmicConfig$projec;
    const plasmicConfigPath = './plasmic.json';
    if (!_fs.default.existsSync(plasmicConfigPath)) {
      throw new Error('Not a plasmic project or plasmic.json file not in project root');
    }
    const plasmicConfig = JSON.parse(_fs.default.readFileSync(plasmicConfigPath, 'utf-8'));
    const tagPrefix = ((_plasmicConfig$i18n = plasmicConfig.i18n) === null || _plasmicConfig$i18n === void 0 ? void 0 : _plasmicConfig$i18n.tagPrefix) || 'n';
    const plasmicCliVersion = _cliCommon.dependenciesVersions['@plasmicapp/cli'];
    const editorProject = (_plasmicConfig$projec = plasmicConfig.projects) === null || _plasmicConfig$projec === void 0 ? void 0 : _plasmicConfig$projec.find(project => project.projectId === editorProjectId);
    const projectVersion = editorProject !== null && editorProject !== void 0 && editorProject.version ? "@".concat(editorProject.version) : '';
    if (plasmicCliVersion && plasmicConfig.cliVersion && (0, _semver.neq)(plasmicConfig.cliVersion, plasmicCliVersion)) {
      plasmicConfig.cliVersion = plasmicCliVersion;
      delete plasmicConfig.$schema;
      _fs.default.writeFileSync(plasmicConfigPath, JSON.stringify(plasmicConfig, null, 2), 'utf-8');
    }
    await (0, _cli.localizationStrings)({
      baseDir: '',
      host: '',
      projects: ["".concat(editorProjectId).concat(projectVersion)],
      format: 'json',
      output: outputPath,
      forceOverwrite: true,
      keyScheme: 'path',
      tagPrefix,
      excludeDeps: undefined,
      yes: true
    });
    (0, _cliCommon.logSuccess)('Localization strings generation completed successfully.');
  } catch (error) {
    (0, _cliCommon.logWarn)("Generating localization strings for Editor components failed: ".concat(error));
  }
};
exports.generateEditorTranslations = generateEditorTranslations;
const mergeEditorTranslations = async (jsxMessageOutputPath, editorTranslationsFilePath) => {
  try {
    const i18nFilePath = jsxMessageOutputPath;
    const i18nContent = _fs.default.readFileSync(i18nFilePath, 'utf8');
    const i18nData = JSON.parse(i18nContent);
    const editorTranslationsContent = _fs.default.readFileSync(editorTranslationsFilePath, 'utf8');
    const editorTranslationsData = JSON.parse(editorTranslationsContent);
    const mergedData = {
      ...i18nData,
      ...editorTranslationsData
    };
    const mergedJSON = JSON.stringify(mergedData, null, 2);
    _fs.default.writeFileSync(i18nFilePath, mergedJSON, 'utf8');
    (0, _cliCommon.logSuccess)('Translations merged successfully.');
  } catch (error) {
    throw new Error("Error merging translations: ".concat(error));
  }
};
exports.mergeEditorTranslations = mergeEditorTranslations;