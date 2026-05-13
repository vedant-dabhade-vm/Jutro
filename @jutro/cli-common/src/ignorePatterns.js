"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ignorePatterns = exports.ignoreConsumersDefaultFiles = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
const ignorePatterns = () => ['**/__mocks__/**', '**/__local_mocks__/**', '**/basic.metadata.schema.json', '**/dist/**', '**/node_modules/**', '**/src/generated/**'];
exports.ignorePatterns = ignorePatterns;
const ignoreConsumersDefaultFiles = exports.ignoreConsumersDefaultFiles = ['**/__tests__/**', '**/tests/**', '**/messages.js', '**/messages.ts', '*d.ts', ...ignorePatterns()];