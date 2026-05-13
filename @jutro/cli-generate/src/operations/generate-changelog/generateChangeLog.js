"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _addStream = _interopRequireDefault(require("add-stream"));
var _conventionalChangelog = _interopRequireDefault(require("conventional-changelog"));
var _fs = _interopRequireDefault(require("fs"));
var _path = require("path");
var _simpleGit = _interopRequireDefault(require("simple-git"));
var _tempfile = _interopRequireDefault(require("tempfile"));
var _cliCommon = require("@jutro/cli-common");
var _changelogConfig = require("./changelog-config");
const createFileIfNotExists = filename => _fs.default.closeSync(_fs.default.openSync(filename, 'a'));
const generateChangeLog = async _ref => {
  let workDir = _ref.workDir,
    forVersion = _ref.forVersion,
    ignoredScopes = _ref.ignoredScopes,
    issuePrefixes = _ref.issuePrefixes,
    forAllTags = _ref.forAllTags;
  const isGitRepo = await (0, _simpleGit.default)(workDir).checkIsRepo();
  if (!isGitRepo) {
    throw new Error('Could not generate changelog - command must be run within a git repository.');
  }
  return new Promise((resolve, reject) => {
    const changeLogFile = (0, _path.join)(workDir, 'CHANGELOG.md');
    createFileIfNotExists(changeLogFile);
    const readStream = _fs.default.createReadStream(changeLogFile);
    const releaseCount = forAllTags ? 0 : 1;
    const options = {
      releaseCount
    };
    const context = {
      version: forVersion
    };
    const gitRawCommitsOpts = {
      extendedRegexp: true,
      grep: ignoredScopes && "^[^(]+\\((".concat(ignoredScopes.join('|'), ")\\)"),
      invertGrep: true
    };
    const changeLogStream = (0, _conventionalChangelog.default)(options, context, gitRawCommitsOpts, {
      ..._changelogConfig.parserOptions,
      issuePrefixes
    }, _changelogConfig.writerOptions).on('error', reject);
    const tmp = (0, _tempfile.default)();
    changeLogStream.pipe((0, _addStream.default)(readStream)).pipe(_fs.default.createWriteStream(tmp)).on('finish', () => {
      _fs.default.createReadStream(tmp).pipe(_fs.default.createWriteStream(changeLogFile)).on('close', () => {
        resolve();
        (0, _cliCommon.logGreen)('Changelog is generated successfully');
      }).on('error', () => reject(new Error('Cannot save changelog to file.')));
    }).on('error', () => reject(new Error('Cannot generate changelog.')));
  });
};
var _default = exports.default = generateChangeLog;