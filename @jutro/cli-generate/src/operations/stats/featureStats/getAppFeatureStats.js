"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getAppFeatureStats = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fs = _interopRequireDefault(require("fs"));
var _glob = require("glob");
var _path = _interopRequireDefault(require("path"));
var _cliCommon = require("@jutro/cli-common");
const ignoreConsumerDefaultMetadata = ['routes.metadata.json5'];
const isConsumerUsingTS = projectPath => {
  const resolvedPath = _path.default.join(projectPath, '**/*.{ts,tsx}');
  const fileList = (0, _glob.sync)(resolvedPath, {
    ignore: _cliCommon.ignoreConsumersDefaultFiles
  });
  return !!fileList.length;
};
const isConsumerUsingMetadata = projectPath => {
  const patterns = [_path.default.join(projectPath, '**/*.{metadata,config}.json5'), _path.default.join(projectPath, '**/metadata/**/*.json5')];
  const fileList = patterns.map(pattern => (0, _glob.sync)(pattern, {
    ignore: [..._cliCommon.ignoreConsumersDefaultFiles, ...ignoreConsumerDefaultMetadata]
  })).reduce((acc, fileSet) => [...acc, ...fileSet], []);
  return !!fileList.length;
};
const getAppFeatureStats = (projectPath, fileList) => fileList.reduce((features, fileName) => {
  const source = _fs.default.readFileSync(_path.default.join(projectPath, fileName), 'utf8').toString();
  if (source.includes('JUTRO_AUTH_ENABLED')) {
    features.hasAuth = !features.hasAuth && true;
  }
  if (source.includes('JUTRO_DATA_DOG_CLIENT_TOKEN')) {
    features.hasDataDog = !features.hasDataDog && true;
  }
  if (source.includes('GA_TRACKING_ID')) {
    features.hasGA = !features.hasGA && true;
  }
  if (source.includes('JUTRO_TSM_ENABLED')) {
    features.hasTSM = !features.hasTSM && true;
  }
  if (source.includes('JUTRO_ZIPKIN_URL')) {
    features.hasZipkin = !features.hasZipkin && true;
  }
  if (source.includes('MICRO_APP_MODE')) {
    features.hasMicroApp = !features.hasMicroApp && true;
  }
  if (source.includes('USE_LEGACY_WEBPACK')) {
    features.usingLegacyWebpack = !features.usingLegacyWebpack && true;
  }
  if (source.includes('JUTRO_LOGGER_LEVEL')) {
    features.hasLogLevelSetting = !features.hasLogLevelSetting && true;
  }
  return features;
}, {
  hasAuth: false,
  hasDataDog: false,
  hasGA: false,
  hasTSM: false,
  hasZipkin: false,
  hasMicroApp: false,
  hasTypeScript: isConsumerUsingTS(projectPath),
  hasMetadata: isConsumerUsingMetadata(projectPath),
  usingLegacyWebpack: false,
  hasLogLevelSetting: false
});
exports.getAppFeatureStats = getAppFeatureStats;