"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mergeTranslations = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _cliCommon = require("@jutro/cli-common");
const extractMessageToCollection = (defaultMessage, id, collection) => {
  if (Object.prototype.hasOwnProperty.call(collection, id)) {
    (0, _cliCommon.logWarn)("The message id: ".concat(id, " has been previously defined"));
  }
  collection[id] = defaultMessage;
};
const mergeTranslations = _ref => {
  let filenamePattern = _ref.filenamePattern,
    outputPath = _ref.outputPath;
  const extractedMessages = (0, _glob.sync)(filenamePattern, {
    ignore: (0, _cliCommon.ignorePatterns)()
  });
  const msg = extractedMessages.map(filename => (0, _fsExtra.readJsonSync)(filename)).reduce((collection, item) => Array.isArray(item) ? [...collection, ...item] : [...collection, item], []);
  const ms2 = msg.reduce((collection, displayKey) => {
    if (displayKey.id) {
      const defaultMessage = displayKey.defaultMessage,
        id = displayKey.id;
      extractMessageToCollection(defaultMessage, id, collection);
    } else {
      Object.keys(displayKey).forEach(key => extractMessageToCollection(displayKey[key], key, collection));
    }
    return collection;
  }, {});
  const sortedExtractedMessages = {};
  Object.keys(ms2).sort().forEach(key => {
    sortedExtractedMessages[key] = ms2[key];
  });
  (0, _fsExtra.outputJsonSync)(outputPath, sortedExtractedMessages, {
    spaces: 2
  });
};
exports.mergeTranslations = mergeTranslations;