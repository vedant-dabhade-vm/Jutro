"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _validateFlagsValidators = require("./validateFlagsValidators");
Object.keys(_validateFlagsValidators).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _validateFlagsValidators[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _validateFlagsValidators[key];
    }
  });
});