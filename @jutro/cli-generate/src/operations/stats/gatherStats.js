"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _fsExtra = require("fs-extra");
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
var _reportGenerationConfig = _interopRequireDefault(require("./report-generation-config.json"));
var _ = require(".");
const writeReportToDisk = (report, filePath) => (0, _fsExtra.outputJSONSync)(filePath, report, {
  spaces: 2
});
const startJutroStatsCollection = async (config, moduleWiseApplicationDirectories) => {
  const featureStatsReport = {};
  const projectStatsReport = {};
  const metadataStatsReport = {};
  const jsStatsReport = {};
  const combinedReports = {};
  const getNestedApplicationFolderPath = (fullPath, parentFolderName) => {
    const mockModuleIndex = fullPath.indexOf(parentFolderName);
    return fullPath.slice(mockModuleIndex);
  };
  const getRelativeApplicationPath = (applicationDirectory, moduleFolder) => {
    const appBasename = (0, _path.basename)(applicationDirectory);
    if (moduleFolder !== appBasename) {
      return getNestedApplicationFolderPath(applicationDirectory, moduleFolder);
    }
    return appBasename;
  };
  for (const _ref of Object.entries(moduleWiseApplicationDirectories)) {
    var _ref2 = (0, _slicedToArray2.default)(_ref, 2);
    const moduleFolder = _ref2[0];
    const applicationDirectories = _ref2[1];
    for (const applicationDirectory of applicationDirectories) {
      (0, _cliCommon.logCyan)("Collecting stats from ".concat(applicationDirectory, "..."));
      const applicationConfig = {
        ...config,
        projectPath: applicationDirectory
      };
      const relativeApplicationPath = getRelativeApplicationPath(applicationDirectory, moduleFolder);
      featureStatsReport[relativeApplicationPath] = (0, _.generateAppFeatureStats)(applicationConfig);
      projectStatsReport[relativeApplicationPath] = await (0, _.generateJutroProjectStats)(applicationConfig);
      metadataStatsReport[relativeApplicationPath] = (0, _.generateMetadataStatsReport)(applicationConfig);
      jsStatsReport[relativeApplicationPath] = (0, _.generateJsStats)(applicationConfig);
      combinedReports[relativeApplicationPath] = {
        JUTRO_APP_METADATA_STATS: metadataStatsReport[relativeApplicationPath],
        JUTRO_APP_JAVASCRIPT_STATS: jsStatsReport[relativeApplicationPath],
        JUTRO_APP_BUILD_INFO: projectStatsReport[relativeApplicationPath],
        JUTRO_FEATURE_STATS: featureStatsReport[relativeApplicationPath]
      };
    }
  }
  const targetPath = (0, _path.join)(config.reportPath, _reportGenerationConfig.default.targetDirectory);
  writeReportToDisk(featureStatsReport, (0, _path.join)(targetPath, _reportGenerationConfig.default.featuresReportFileName));
  writeReportToDisk(projectStatsReport, (0, _path.join)(targetPath, _reportGenerationConfig.default.projectReportFileName));
  writeReportToDisk(metadataStatsReport, (0, _path.join)(targetPath, _reportGenerationConfig.default.metadataReportFileName));
  writeReportToDisk(jsStatsReport, (0, _path.join)(targetPath, _reportGenerationConfig.default.jsReportFileName));
  writeReportToDisk(combinedReports, (0, _path.join)(targetPath, _reportGenerationConfig.default.combinedReportFileName));
};
var _default = exports.default = startJutroStatsCollection;