"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _cli = require("./cli");
Object.keys(_cli).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _cli[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _cli[key];
    }
  });
});