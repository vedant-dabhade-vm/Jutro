"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
const parserOptions = {
  headerPattern: /^(\w*)(?:\((.*)\))?: (.*?)(?:\((\w+-\d+|_|)\))?$/,
  headerCorrespondence: ['type', 'scope', 'subject', 'issue'],
  noteKeywords: ['BREAKING CHANGE', 'OWNERSHIP CHANGE', 'DEPRECATION'],
  revertPattern: /^revert:\s([\s\S]*?)\s*This reverts commit (\w*)\./
};
var _default = exports.default = parserOptions;