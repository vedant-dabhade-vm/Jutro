"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyNewPageCodemods = void 0;
var _glob = require("glob");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _upperFirst = _interopRequireDefault(require("lodash/upperFirst"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _newPageCodemods = require("./newPageCodemods");
const applyNewPageCodemods = _ref => {
  let pageName = _ref.pageName,
    path = _ref.path,
    pathToComponentMap = _ref.pathToComponentMap,
    pathToAppRoutes = _ref.pathToAppRoutes;
  const filesToApplyCodemods = (0, _glob.sync)((0, _path.join)(pathToComponentMap), {
    ignore: (0, _cliCommon.ignorePatterns)()
  });
  if ((0, _isEmpty.default)(filesToApplyCodemods)) {
    (0, _cliCommon.logWarn)("Unable to find \"".concat(pathToComponentMap, "\". Make sure to add your new page to the app level componentMap if needed"));
  }
  const metadataFilesToMigrate = (0, _glob.sync)((0, _path.join)(pathToAppRoutes), {
    ignore: (0, _cliCommon.ignorePatterns)()
  });
  if ((0, _isEmpty.default)(metadataFilesToMigrate)) {
    (0, _cliCommon.logWarn)("Unable to find \"".concat(pathToAppRoutes, "\". Make sure to add your new page to your metadata routes"));
  }
  const newPageMigrations = {
    jsMigrations: (0, _newPageCodemods.componentMapCodemod)({
      name: (0, _upperFirst.default)(pageName),
      pathToNewComponent: (0, _path.relative)((0, _path.dirname)((0, _path.resolve)(_process.default.cwd(), pathToComponentMap)), (0, _path.resolve)(path, (0, _upperFirst.default)(pageName)))
    }),
    metadataMigrations: (0, _newPageCodemods.addPageToAppRoutesMetadata)((0, _upperFirst.default)(pageName))
  };
  (0, _cliCommon.applyJsMigrations)(pathToComponentMap)(newPageMigrations.jsMigrations);
  const fileMetadata = metadataFilesToMigrate[0] && (0, _cliCommon.parseMetadataFromFile)(metadataFilesToMigrate[0]);
  if (fileMetadata) {
    (0, _cliCommon.applyMetadataMigrations)(pathToAppRoutes, '**/*schema.json', fileMetadata === null || fileMetadata === void 0 ? void 0 : fileMetadata.jutro)(newPageMigrations.metadataMigrations);
  }
};
exports.applyNewPageCodemods = applyNewPageCodemods;