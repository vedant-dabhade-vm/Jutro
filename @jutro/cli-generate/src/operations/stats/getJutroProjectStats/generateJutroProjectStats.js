"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateJutroProjectStats = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
var _getCommitHash = require("../../getCommitHash");
const generateJutroProjectStats = async _ref => {
  let projectStatsFileNamePattern = _ref.projectStatsFileNamePattern,
    ignorePatterns = _ref.ignorePatterns,
    projectPath = _ref.projectPath;
  const indexJsFiles = (0, _glob.sync)((0, _path.join)(projectPath, projectStatsFileNamePattern), {
    ignore: [..._cliCommon.ignoreConsumersDefaultFiles, ...ignorePatterns.split(',')],
    cwd: projectPath
  });
  const appDetails = indexJsFiles.reduce((versions, indexJsFile) => {
    const jsonContent = (0, _fsExtra.readJsonSync)(indexJsFile);
    let appVersionData = {};
    if (jsonContent.dependencies && (jsonContent.dependencies['@jutro/app'] || jsonContent.dependencies['@jutro/lab-preview-micro-app'])) {
      appVersionData = {
        ...versions,
        '@jutro/app': jsonContent.dependencies['@jutro/app']
      };
    }
    if (jsonContent.devDependencies && jsonContent.devDependencies['@jutro/cli-platform']) {
      appVersionData = {
        ...versions,
        ...appVersionData,
        '@jutro-platform': jsonContent.devDependencies['@jutro/cli-platform']
      };
    }
    return {
      ...versions,
      ...appVersionData,
      ...(jsonContent.name && {
        appName: jsonContent.name
      }),
      ...(jsonContent.version && {
        appVersion: jsonContent.version
      })
    };
  }, {});
  const commitHash = await (0, _getCommitHash.getCommitHash)(projectPath);
  return {
    ...appDetails,
    ...commitHash
  };
};
exports.generateJutroProjectStats = generateJutroProjectStats;