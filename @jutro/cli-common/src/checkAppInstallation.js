"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.notInstalledMessage = exports.checkAppInstallation = void 0;
var _fsExtra = require("fs-extra");
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _logging = require("./logging");
const notInstalledMessage = exports.notInstalledMessage = 'Your application is not installed. Please be sure to install it via npm or yarn.';
const checkAppInstallation = function () {
  let path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _process.default.cwd();
  if (!(0, _fsExtra.existsSync)((0, _path.join)(path, 'node_modules'))) {
    (0, _logging.logError)(notInstalledMessage);
    return false;
  }
  return true;
};
exports.checkAppInstallation = checkAppInstallation;