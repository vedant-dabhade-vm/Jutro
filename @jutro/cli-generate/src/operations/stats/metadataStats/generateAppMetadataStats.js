"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateMetadataStatsReport = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _glob = require("glob");
var _cliCommon = require("@jutro/cli-common");
var _getMetadataFromFile = require("./getMetadataFromFile");
var _metadataStatsOnSingleFile = require("./metadataStatsOnSingleFile");
const generateMetadataStatsReport = _ref => {
  let metadataStatsFileNamePattern = _ref.metadataStatsFileNamePattern,
    ignorePatterns = _ref.ignorePatterns,
    projectPath = _ref.projectPath;
  const metadataFiles = (0, _glob.sync)(metadataStatsFileNamePattern, {
    ignore: [..._cliCommon.ignoreConsumersDefaultFiles, ...ignorePatterns.split(',')],
    cwd: projectPath
  });
  const result = metadataFiles.map((0, _getMetadataFromFile.getMetadataFromFile)(projectPath)).reduce((acc, metadata) => (0, _metadataStatsOnSingleFile.getMetadataStatsOnSingleFile)(acc, metadata), {});
  return result;
};
exports.generateMetadataStatsReport = generateMetadataStatsReport;