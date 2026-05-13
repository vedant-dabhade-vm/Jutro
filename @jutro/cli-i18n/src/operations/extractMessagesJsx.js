"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.extractMessagesJsx = void 0;
var _fsExtra = require("fs-extra");
var _glob = _interopRequireDefault(require("glob"));
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cli = require("@formatjs/cli");
var _cliCommon = require("@jutro/cli-common");
const defaultFileNamePattern = 'src/**/*.{ts,tsx,js,jsx}';
const defaultOutputFileName = 'i18n/src/js-jsx-strings.json';
const extractMessagesJsx = async _ref => {
  let _ref$basePath = _ref.basePath,
    basePath = _ref$basePath === void 0 ? _process.default.cwd() : _ref$basePath,
    _ref$fileNamePattern = _ref.fileNamePattern,
    fileNamePattern = _ref$fileNamePattern === void 0 ? defaultFileNamePattern : _ref$fileNamePattern,
    _ref$globIgnorePatter = _ref.globIgnorePatterns,
    globIgnorePatterns = _ref$globIgnorePatter === void 0 ? (0, _cliCommon.ignorePatterns)() : _ref$globIgnorePatter,
    _ref$outputFilePath = _ref.outputFilePath,
    outputFilePath = _ref$outputFilePath === void 0 ? (0, _path.join)(basePath, defaultOutputFileName) : _ref$outputFilePath;
  (0, _cliCommon.logGreen)("Beginning jsx message extraction.");
  const files = _glob.default.sync((0, _path.join)(basePath, fileNamePattern), {
    ignore: globIgnorePatterns
  });
  await (0, _cli.extractAndWrite)(files, {
    format: (0, _fsExtra.existsSync)((0, _path.join)(__dirname, 'formatter.ts')) ? (0, _path.join)(__dirname, 'formatter.ts') : (0, _path.join)(__dirname, 'formatter.js'),
    idInterpolationPattern: '[sha512:contyarnenthash:base64:6]',
    outFile: outputFilePath
  });
  (0, _cliCommon.logSuccess)('Jsx message extraction completed successfully.');
};
exports.extractMessagesJsx = extractMessagesJsx;