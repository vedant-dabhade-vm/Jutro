"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "parserOptions", {
  enumerable: true,
  get: function () {
    return _parserOpts.default;
  }
});
Object.defineProperty(exports, "writerOptions", {
  enumerable: true,
  get: function () {
    return _writerOpts.default;
  }
});
var _parserOpts = _interopRequireDefault(require("./parserOpts"));
var _writerOpts = _interopRequireDefault(require("./writerOpts"));