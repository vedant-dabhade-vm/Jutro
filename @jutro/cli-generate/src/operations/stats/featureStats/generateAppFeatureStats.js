"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateAppFeatureStats = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _glob = require("glob");
var _cliCommon = require("@jutro/cli-common");
var _getAppFeatureStats = require("./getAppFeatureStats");
const generateAppFeatureStats = _ref => {
  let featureStatsFileNamePattern = _ref.featureStatsFileNamePattern,
    ignorePatterns = _ref.ignorePatterns,
    projectPath = _ref.projectPath;
  const projectConfigFiles = (0, _glob.sync)(featureStatsFileNamePattern, {
    ignore: [..._cliCommon.ignoreConsumersDefaultFiles, ...ignorePatterns.split(',')],
    cwd: projectPath
  });
  let finalResult = {};
  finalResult = (0, _getAppFeatureStats.getAppFeatureStats)(projectPath, projectConfigFiles);
  return finalResult;
};
exports.generateAppFeatureStats = generateAppFeatureStats;