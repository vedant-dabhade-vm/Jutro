"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.expanderHasher = expanderHasher;
require("core-js/modules/web.dom-collections.iterator.js");
const EXTENSION_DELIMITER = ':::';
const EXTENSION_EMOJIS = ['🐔', '🏆', '🤙', '🤯', '🎆'];
const EXTENSION_CHARS = ['𠜎', '𠜱', '𠲖', '𠴕', '𢺳', '𠸏', 'дд', 'ςς', 'ते', 'жж', 'க்', 'లో', 'юю', 'ြြ', 'ਲੋ', 'ਹੈ', 'թթ', 'তা'];
function getStringRatio(str) {
  const MIN_LENGTH = 10;
  const MAX_LENGTH = 20;
  if (str.length <= MIN_LENGTH) {
    return 1;
  }
  if (str.length <= MAX_LENGTH) {
    return 0.5;
  }
  return 0.3;
}
function expanderHasher(str) {
  const stringWithDelimiter = "".concat(str).concat(EXTENSION_DELIMITER);
  const ratio = getStringRatio(str);
  const extensionLength = Math.max(Math.round(str.length * ratio) - 3, 2);
  const randomIndex = Math.floor(Math.random() * EXTENSION_EMOJIS.length);
  const randomEmoji = EXTENSION_EMOJIS[randomIndex];
  const stringWithDelimiterAndEmoji = "".concat(stringWithDelimiter).concat(randomEmoji);
  const iterableLength = extensionLength - 2;
  const allChars = EXTENSION_EMOJIS.concat(EXTENSION_CHARS);
  return [...Array(iterableLength)].reduce(accString => {
    const index = Math.floor(Math.random() * allChars.length);
    return "".concat(accString).concat(allChars[index]);
  }, stringWithDelimiterAndEmoji);
}