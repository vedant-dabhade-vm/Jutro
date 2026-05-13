"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.checkIfFileExists = void 0;
var _fs = require("fs");
const checkIfFileExists = async path => {
  try {
    await _fs.promises.access(path, _fs.constants.O_RDWR);
    return true;
  } catch (error) {
    return false;
  }
};
exports.checkIfFileExists = checkIfFileExists;