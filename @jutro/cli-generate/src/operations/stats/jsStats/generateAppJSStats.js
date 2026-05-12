"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateJsStats = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _glob = require("glob");
var _cliCommon = require("@jutro/cli-common");
var _getAstFromFile = require("./getAstFromFile");
var _jsStatsOnSingleFile = require("./jsStatsOnSingleFile");
const generateJsStats = _ref => {
  let jsStatsFileNamePattern = _ref.jsStatsFileNamePattern,
    ignorePatterns = _ref.ignorePatterns,
    projectPath = _ref.projectPath;
  const projectJSFiles = (0, _glob.sync)(jsStatsFileNamePattern, {
    ignore: [..._cliCommon.ignoreConsumersDefaultFiles, ...ignorePatterns.split(',')],
    cwd: projectPath
  });
  const finalResult = projectJSFiles.map((0, _getAstFromFile.getAstFromFile)(projectPath)).reduce((acc, fileAst) => (0, _jsStatsOnSingleFile.getJSStats)(acc, fileAst, projectPath), {});
  return finalResult;
};
exports.generateJsStats = generateJsStats;