"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getConsumerApplicationPackage = void 0;
var _fsExtra = require("fs-extra");
var _logging = require("./logging");
const getConsumerApplicationPackage = source => {
  try {
    return (0, _fsExtra.readJsonSync)(source);
  } catch (e) {
    (0, _logging.logError)("Could not find a ".concat(source, " file. Make sure you are running this command from the correct directory"));
    return null;
  }
};
exports.getConsumerApplicationPackage = getConsumerApplicationPackage;