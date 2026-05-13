"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.extractMetadataMessages = void 0;
require("core-js/modules/es.string.replace.js");
var _commentJson = require("comment-json");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _path = _interopRequireDefault(require("path"));
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
const traverseAndExtracti18nMessageIds = metadata => {
  let ids = [];
  for (const key in metadata) {
    if (metadata[key] && typeof metadata[key] === 'object') {
      if (metadata[key].id && metadata[key].defaultMessage) {
        ids.push({
          id: metadata[key].id,
          defaultMessage: metadata[key].defaultMessage,
          description: metadata[key].description
        });
      }
      ids = ids.concat(traverseAndExtracti18nMessageIds(metadata[key]));
    }
  }
  return ids;
};
const lintMessages = messages => messages.reduce((allMessages, _ref) => {
  let id = _ref.id,
    defaultMessage = _ref.defaultMessage,
    description = _ref.description;
  const messageIndex = allMessages.findIndex(item => item.id === id);
  if (messageIndex >= 0) {
    (0, _cliCommon.logWarn)("The message id: ".concat(id, " has been previously defined"));
  } else {
    allMessages.push({
      id,
      defaultMessage,
      description
    });
  }
  return allMessages;
}, []);
const extractMetadataMessages = _ref2 => {
  let filenamePattern = _ref2.filenamePattern,
    outputDir = _ref2.outputDir,
    _ref2$globIgnores = _ref2.globIgnores,
    globIgnores = _ref2$globIgnores === void 0 ? (0, _cliCommon.ignorePatterns)() : _ref2$globIgnores;
  (0, _cliCommon.logGreen)('Extracting UI metadata messages');
  (0, _glob.sync)(filenamePattern, {
    ignore: globIgnores
  }).forEach(file => {
    var _splitFilePath$pop;
    const uiMetadata = (0, _commentJson.parse)((0, _fsExtra.readFileSync)(_path.default.resolve(_process.default.cwd(), file)).toString());
    const messages = traverseAndExtracti18nMessageIds(uiMetadata);
    const splitFilePath = file.replace('./', '').split('/');
    const fileName = splitFilePath === null || splitFilePath === void 0 ? void 0 : (_splitFilePath$pop = splitFilePath.pop()) === null || _splitFilePath$pop === void 0 ? void 0 : _splitFilePath$pop.replace(/\.[^/.]+$/, '.json');
    const filePath = _path.default.join(outputDir, splitFilePath.join('/'));
    const outputFilePath = fileName ? _path.default.join(filePath, fileName) : filePath;
    (0, _fsExtra.outputJsonSync)(outputFilePath, lintMessages(messages), {
      spaces: 2
    });
  });
  (0, _cliCommon.logSuccess)('Finished UI metadata message extraction');
};
exports.extractMetadataMessages = extractMetadataMessages;