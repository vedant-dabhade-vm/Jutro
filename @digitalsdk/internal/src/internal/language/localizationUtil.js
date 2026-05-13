"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getDefaultLanguage = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
const getDefaultLanguage = languages => {
  const _languages$sort = languages.sort((a, b) => a.priority - b.priority),
    _languages$sort2 = (0, _slicedToArray2.default)(_languages$sort, 1),
    defaultLanguage = _languages$sort2[0];
  return defaultLanguage ? defaultLanguage.code : undefined;
};
exports.getDefaultLanguage = getDefaultLanguage;