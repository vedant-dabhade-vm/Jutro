"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.build = void 0;
var _cliCommon = require("@jutro/cli-common");
var _chalk = _interopRequireDefault(require("chalk"));
var _fsExtra = require("fs-extra");
var _path = require("path");
var _browsersHelper = require("react-dev-utils/browsersHelper");
var _checkRequiredFiles = _interopRequireDefault(require("react-dev-utils/checkRequiredFiles"));
var _FileSizeReporter = require("react-dev-utils/FileSizeReporter");
var _formatWebpackMessages = _interopRequireDefault(require("react-dev-utils/formatWebpackMessages"));
var _printBuildError = _interopRequireDefault(require("react-dev-utils/printBuildError"));
var _printHostingInstructions = _interopRequireDefault(require("react-dev-utils/printHostingInstructions"));
var _webpack = _interopRequireDefault(require("webpack"));
var envScripts = _interopRequireWildcard(require("../webpack/configs/env"));
var _paths = _interopRequireDefault(require("../webpack/configs/paths"));
var _webpack2 = _interopRequireDefault(require("../webpack/configs/webpack.factory"));
var _webpack3 = require("../webpack/webpack");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const chalk = _chalk.default;
const build = async _ref => {
  var _require;
  let mode = _ref.mode,
    writeBuildStatsToFile = _ref.writeBuildStatsToFile,
    showProgress = _ref.showProgress;
  const inferredMode = process.env.NODE_ENV || mode;
  envScripts.init(inferredMode);
  const paths = (0, _paths.default)();
  const isInteractive = process.stdout.isTTY;
  process.env.writeBuildStatsToFile = writeBuildStatsToFile.toString();
  if (!(0, _checkRequiredFiles.default)([paths.appHtml, paths.appIndexJs])) {
    process.exit(1);
  }
  const webpackOverrides = (0, _fsExtra.existsSync)(paths.appJutroConfig) ? (_require = require(paths.appJutroConfig)) === null || _require === void 0 ? void 0 : _require.webpack : null;
  const env = envScripts.getClientEnvironment({
    moduleFederationConfig: webpackOverrides === null || webpackOverrides === void 0 ? void 0 : webpackOverrides.moduleFederation
  });
  const builtWebpackConfig = await (0, _webpack2.default)(inferredMode, webpackOverrides);
  const config = (0, _webpack3.overrideWebpack)(builtWebpackConfig, webpackOverrides, env, inferredMode);
  try {
    await (0, _browsersHelper.checkBrowsers)(paths.appPath, isInteractive);
    const previousFileSizes = await (0, _FileSizeReporter.measureFileSizesBeforeBuild)(paths.appBuild);
    (0, _fsExtra.emptyDirSync)(paths.appBuild);
    copyPublicFolder();
    await buildExe(previousFileSizes).then(buildResult => onBuildSuccess(buildResult, config)).catch(onBuildError);
  } catch (err) {
    const typedError = err;
    if (typedError && typedError.message) {
      (0, _cliCommon.log)(typedError.message);
    }
    process.exit(1);
  }
  function buildExe(previousFileSizes) {
    (0, _cliCommon.log)('Creating an optimized production build...');
    const compiler = (0, _webpack.default)(config);
    if (showProgress) {
      const progress = new _webpack.default.ProgressPlugin({
        activeModules: true,
        handler(percentage, message, info, file) {
          (0, _cliCommon.log)(chalk.yellow.bold("".concat((percentage * 100).toFixed(), "%")) + chalk.yellow(" (".concat(message, "): ")) + "".concat(info));
          if (file) {
            (0, _cliCommon.log)("".concat(chalk.yellow('file:'), " ").concat(file));
          }
        }
      });
      progress.apply(compiler);
    }
    return new Promise((resolve, reject) => {
      compiler.run((err, stats) => {
        let messages;
        if (err) {
          if (!err.message) {
            return reject(err);
          }
          let errMessage = err.message;
          if (Object.prototype.hasOwnProperty.call(err, 'postcssNode')) {
            errMessage += "\nCompileError: Begins at CSS selector ".concat(err.postcssNode.selector);
          }
          messages = (0, _formatWebpackMessages.default)({
            errors: [errMessage],
            warnings: [],
            _showErrors: true,
            _showWarnings: true
          });
        } else {
          const statsOutput = stats === null || stats === void 0 ? void 0 : stats.toJson({
            all: false,
            warnings: true,
            errors: true
          });
          messages = (0, _formatWebpackMessages.default)(statsOutput);
        }
        if (messages.errors.length) {
          if (messages.errors.length > 1) {
            messages.errors.length = 1;
          }
          return reject(new Error(messages.errors.join('\n\n')));
        }
        if (process.env.CI && (typeof process.env.CI !== 'string' || process.env.CI.toLowerCase() !== 'false') && messages.warnings.length) {
          const filteredWarnings = messages.warnings.filter(w => !/Failed to parse source map/.test(w));
          if (filteredWarnings.length) {
            (0, _cliCommon.logYellow)('\nTreating warnings as errors because process.env.CI = true.\n' + 'Most CI servers set it automatically.\n');
            return reject(new Error(filteredWarnings.join('\n\n')));
          }
        }
        const resolveArgs = {
          stats,
          previousFileSizes,
          warnings: messages.warnings
        };
        return resolve(resolveArgs);
      });
    });
  }
  function copyPublicFolder() {
    (0, _fsExtra.copySync)(paths.appPublic, paths.appBuild, {
      dereference: true,
      filter: file => file !== paths.appHtml
    });
  }
};
exports.build = build;
const onBuildSuccess = (_ref2, config) => {
  let stats = _ref2.stats,
    previousFileSizes = _ref2.previousFileSizes,
    warnings = _ref2.warnings;
  const paths = (0, _paths.default)();
  const WARN_AFTER_BUNDLE_GZIP_SIZE = 512 * 1024;
  const WARN_AFTER_CHUNK_GZIP_SIZE = 1024 * 1024;
  if (warnings.length) {
    (0, _cliCommon.logYellow)('Compiled with warnings.\n');
    (0, _cliCommon.log)(warnings.join('\n\n'));
    (0, _cliCommon.log)("\nSearch for the ".concat(chalk.underline(chalk.yellow('keywords')), " to learn more about each warning."));
    (0, _cliCommon.log)("To ignore, add ".concat(chalk.cyan('// eslint-disable-next-line'), " to the line before.\n"));
  } else {
    (0, _cliCommon.logGreen)('Compiled successfully.\n');
  }
  (0, _cliCommon.log)('File sizes after gzip:\n');
  (0, _FileSizeReporter.printFileSizesAfterBuild)(stats, previousFileSizes, paths.appBuild, WARN_AFTER_BUNDLE_GZIP_SIZE, WARN_AFTER_CHUNK_GZIP_SIZE);
  const appPackage = require(paths.appPackageJson);
  const publicUrl = paths.publicUrlOrPath;
  const _ref3 = config.output || {},
    publicPath = _ref3.publicPath;
  const buildFolder = (0, _path.relative)(process.cwd(), paths.appBuild);
  const useYarn = (0, _fsExtra.existsSync)(paths.yarnLockFile);
  (0, _printHostingInstructions.default)(appPackage, publicUrl, publicPath, buildFolder, useYarn);
};
const onBuildError = err => {
  const tscCompileOnError = process.env.TSC_COMPILE_ON_ERROR === 'true';
  if (tscCompileOnError) {
    (0, _cliCommon.logYellow)('Compiled with the following type errors (you may want to check these before deploying your app):\n');
    (0, _printBuildError.default)(err);
  } else {
    (0, _cliCommon.logRed)('Failed to compile.\n');
    (0, _printBuildError.default)(err);
    process.exit(1);
  }
};