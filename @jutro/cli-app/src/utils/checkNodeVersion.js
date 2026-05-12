"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.checkNodeVersion = void 0;
var _semver = require("semver");
var _cliCommon = require("@jutro/cli-common");
const checkNodeVersion = () => {
  const warningMessage = getNodeDeprecationWarning({
    nodeVersion: process.versions.node
  });
  if (warningMessage) {
    (0, _cliCommon.logWarn)(warningMessage);
  }
};
exports.checkNodeVersion = checkNodeVersion;
const getNodeDeprecationWarning = _ref => {
  let nodeVersion = _ref.nodeVersion;
  if ((0, _semver.satisfies)(nodeVersion, '< 22')) {
    return "Node 18 is reaching its End of Life in April 2025 and will be out of support after that date. This means that Node 18 usage in JDP is deprecated.\n                Please update to Node version 22.6.0 or newer using JDP\u2019s update opt-in feature.\n                More information on Node releases schedule: https://github.com/nodejs/release?tab=readme-ov-file#release-schedule";
  }
  return undefined;
};