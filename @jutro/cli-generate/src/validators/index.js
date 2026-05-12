"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _generateFlagsValidators = require("./generateFlagsValidators");
Object.keys(_generateFlagsValidators).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _generateFlagsValidators[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _generateFlagsValidators[key];
    }
  });
});