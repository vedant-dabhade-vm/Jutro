"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mergeBizCompTranslations = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/es.array.unscopables.flat.js");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _groupBy = _interopRequireDefault(require("lodash/groupBy"));
var _path = _interopRequireDefault(require("path"));
var _cliCommon = require("@jutro/cli-common");
const writeBizJsonOutput = (outputDir, filename, content) => {
  (0, _fsExtra.writeJsonSync)(_path.default.join(outputDir, filename), content, {
    spaces: 2
  });
};
const mergeBizCompTranslations = _ref => {
  var _require$main$paths, _require$main;
  let outputDir = _ref.outputDir,
    _ref$pathsToNodeModul = _ref.pathsToNodeModules,
    pathsToNodeModules = _ref$pathsToNodeModul === void 0 ? [_path.default.resolve('node_modules'), ...((_require$main$paths = (_require$main = require.main) === null || _require$main === void 0 ? void 0 : _require$main.paths) !== null && _require$main$paths !== void 0 ? _require$main$paths : '')] : _ref$pathsToNodeModul;
  (0, _fsExtra.mkdirpSync)(outputDir);
  const translationPaths = Object.values(pathsToNodeModules.reduceRight((result, pathToNodeModules) => {
    const pathsGroupedByBusinessPattern = (0, _groupBy.default)((0, _glob.sync)(_path.default.join(pathToNodeModules, '@business-patterns', '*', 'translations', '*.json')), filePath => _path.default.basename(_path.default.join(filePath, '../..')));
    return {
      ...result,
      ...pathsGroupedByBusinessPattern
    };
  }, {})).flat();
  if (translationPaths.length === 0) {
    writeBizJsonOutput(outputDir, 'meta.json', {
      translationsAvailable: false
    });
    return;
  }
  writeBizJsonOutput(outputDir, 'meta.json', {
    translationsAvailable: true
  });
  const translationPathsGroupedByFileName = (0, _groupBy.default)(translationPaths, filePath => _path.default.parse(filePath).base);
  Object.keys(translationPathsGroupedByFileName).forEach(outputFileName => {
    const content = translationPathsGroupedByFileName[outputFileName].reduce((fileContent, source) => ({
      ...fileContent,
      ...(0, _fsExtra.readJSONSync)(source)
    }), {});
    writeBizJsonOutput(outputDir, outputFileName, content);
    (0, _cliCommon.logSuccess)("Translations merged to ".concat(outputDir, "/").concat(outputFileName, ".json!"));
  });
};
exports.mergeBizCompTranslations = mergeBizCompTranslations;