"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runLinters = exports.ALL_FILES_PATTERN = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _child_process = require("child_process");
var _fs = require("fs");
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
function runLinter(linter) {
  const additionalInfo = linter.additionalInfo ? " ".concat(linter.additionalInfo) : '';
  const fullCommand = "".concat(linter.command).concat(additionalInfo);
  try {
    const linterBinPath = (0, _path.join)(_process.default.cwd(), 'node_modules', '.bin', linter.command);
    if (!(0, _fs.existsSync)(linterBinPath)) {
      (0, _cliCommon.logError)("Linter not installed: ".concat(fullCommand));
      return fullCommand;
    }
    (0, _cliCommon.log)("Running linter: ".concat(fullCommand));
    (0, _child_process.execSync)("".concat(linterBinPath, " ").concat(linter.options), {
      stdio: 'inherit'
    });
    return '';
  } catch (err) {
    return fullCommand;
  }
}
const ALL_FILES_PATTERN = exports.ALL_FILES_PATTERN = '**/*.{ts,tsx,js,jsx,json,json5,scss,css,html,mdx}';
const runLinters = linters => {
  const lintingFailures = linters.reduce((acc, linter) => {
    const failureMessage = runLinter(linter);
    if (failureMessage) {
      return [...acc, failureMessage];
    }
    return acc;
  }, []);
  if (lintingFailures.length) {
    (0, _cliCommon.logError)("\u2717 Linting failed");
    lintingFailures.forEach(failure => (0, _cliCommon.logError)("".concat(failure, " failed to complete successfully")));
    return 1;
  }
  (0, _cliCommon.logSuccess)('✓ Linters executed successfully');
  return null;
};
exports.runLinters = runLinters;