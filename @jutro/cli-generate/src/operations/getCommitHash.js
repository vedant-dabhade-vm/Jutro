"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getCommitHash = void 0;
var _simpleGit = _interopRequireDefault(require("simple-git"));
var _cliCommon = require("@jutro/cli-common");
const getCommitHash = async projectPath => {
  let hash;
  try {
    hash = await (0, _simpleGit.default)(projectPath).revparse(['--short', 'HEAD']);
  } catch (error) {
    (0, _cliCommon.logError)("Unable to parse git commit hash, please check if you are in a git repository\nError is :- ".concat(error));
  }
  return {
    commithash: hash
  };
};
exports.getCommitHash = getCommitHash;