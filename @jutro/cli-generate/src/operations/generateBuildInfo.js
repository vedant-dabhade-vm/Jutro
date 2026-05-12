"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateBuildInfo = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _cliCommon = require("@jutro/cli-common");
var _getCommitHash = require("./getCommitHash");
const addCustomBuildValues = input => {
  if (input.trim() === '') {
    return {};
  }
  const keyValuePairs = input.split(' ');
  const buildValuesObject = {};
  for (const pair of keyValuePairs) {
    const _pair$split = pair.split(':'),
      _pair$split2 = (0, _slicedToArray2.default)(_pair$split, 2),
      name = _pair$split2[0],
      value = _pair$split2[1];
    buildValuesObject[name] = value;
  }
  return buildValuesObject;
};
const getPackageJsonInfo = (packageDir, outputFile) => {
  try {
    const packageJsonPath = "".concat(packageDir, "/package.json");
    const packageData = (0, _fsExtra.readJSONSync)(packageJsonPath);
    const APPLICATION_NAME = packageData.name,
      APPLICATION_VERSION = packageData.version;
    const JUTRO_VERSION = (0, _cliCommon.getJutroVersion)(packageJsonPath);
    return {
      APPLICATION_NAME,
      APPLICATION_VERSION,
      JUTRO_VERSION
    };
  } catch (e) {
    console.error("Jutro could not read application package.json, version information will not be available in ".concat(outputFile, ". ").concat(e));
    return {};
  }
};
const generateBuildInfo = async _ref => {
  let outputDir = _ref.outputDir,
    outputFile = _ref.outputFile,
    packageDir = _ref.packageDir,
    buildValues = _ref.buildValues;
  (0, _cliCommon.logGreenAnnouncement)('Generating application build information');
  const additionalBuildInfo = addCustomBuildValues(buildValues);
  const packageFileBuildInfo = getPackageJsonInfo(packageDir, outputFile);
  const _ref2 = (await (0, _getCommitHash.getCommitHash)(packageDir)) || {},
    commithash = _ref2.commithash;
  const buildInfo = {
    ...packageFileBuildInfo,
    ...additionalBuildInfo,
    ...(commithash ? {
      COMMIT_HASH: commithash
    } : {})
  };
  const fileName = "".concat(outputDir, "/").concat(outputFile, ".json");
  if ((0, _isEmpty.default)(buildInfo)) {
    (0, _cliCommon.logError)("Unable to create ".concat(fileName, ". No build information has been collected"));
    return;
  }
  (0, _fsExtra.outputJsonSync)(fileName, buildInfo);
  (0, _cliCommon.logSuccess)("Build information has been written to ".concat(fileName, "!"));
};
exports.generateBuildInfo = generateBuildInfo;