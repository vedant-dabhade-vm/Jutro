"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isBigEndian = isBigEndian;
require("core-js/modules/es.typed-array.uint8-array.js");
require("core-js/modules/es.typed-array.fill.js");
require("core-js/modules/es.typed-array.set.js");
require("core-js/modules/es.typed-array.sort.js");
require("core-js/modules/es.typed-array.uint32-array.js");
function isBigEndian() {
  return new Uint8Array(new Uint32Array([0x12345678]).buffer)[0] === 0x12;
}