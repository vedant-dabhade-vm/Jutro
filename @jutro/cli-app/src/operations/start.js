"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.start = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _fs = require("fs");
var _browsersHelper = require("react-dev-utils/browsersHelper");
var _checkRequiredFiles = _interopRequireDefault(require("react-dev-utils/checkRequiredFiles"));
var _openBrowser = _interopRequireDefault(require("react-dev-utils/openBrowser"));
var _WebpackDevServerUtils = require("react-dev-utils/WebpackDevServerUtils");
var _semver = _interopRequireDefault(require("semver"));
var _webpack = _interopRequireDefault(require("webpack"));
var _webpackDevServer = _interopRequireDefault(require("webpack-dev-server"));
var _cliCommon = require("@jutro/cli-common");
var envScripts = _interopRequireWildcard(require("./webpack/configs/env"));
var _paths = _interopRequireDefault(require("./webpack/configs/paths"));
var _webpack2 = _interopRequireDefault(require("./webpack/configs/webpack.factory"));
var _helpers = require("./webpack/utils/helpers");
var _webpackDevServer2 = _interopRequireDefault(require("./webpack/utils/webpackDevServer.config"));
var _webpack3 = require("./webpack/webpack");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const start = async _ref => {
  var _require;
  let mode = _ref.mode;
  const inferredMode = process.env.NODE_ENV || mode;
  envScripts.init(inferredMode);
  const paths = (0, _paths.default)();
  const react = await Promise.resolve("".concat(require.resolve('react', {
    paths: [paths.appPath]
  }))).then(s => _interopRequireWildcard(require(s)));
  const webpackOverrides = (0, _fs.existsSync)(paths.appJutroConfig) ? (_require = require(paths.appJutroConfig)) === null || _require === void 0 ? void 0 : _require.webpack : null;
  const env = envScripts.getClientEnvironment({
    publicUrl: paths.publicUrlOrPath.replace(/\/$/, ''),
    moduleFederationConfig: webpackOverrides === null || webpackOverrides === void 0 ? void 0 : webpackOverrides.moduleFederation
  });
  const useYarn = (0, _fs.existsSync)(paths.yarnLockFile);
  const isInteractive = process.stdout.isTTY;
  if (!(0, _checkRequiredFiles.default)([paths.appHtml, paths.appIndexJs])) {
    process.exit(1);
  }
  const DEFAULT_PORT = parseInt(process.env.PORT || '3000', 10);
  const HOST = process.env.HOST || '0.0.0.0';
  if (process.env.HOST) {
    (0, _cliCommon.logCyan)('Attempting to bind to HOST environment variable:');
    (0, _cliCommon.logBoldYellow)(process.env.HOST);
    (0, _cliCommon.log)("If this was unintentional, check that you haven't mistakenly set it in your shell.");
    (0, _cliCommon.log)("Learn more here: ");
    (0, _cliCommon.logYellow)('https://cra.link/advanced-config \n');
  }
  try {
    await (0, _browsersHelper.checkBrowsers)(paths.appPath, isInteractive);
    const port = await (0, _WebpackDevServerUtils.choosePort)(HOST, DEFAULT_PORT);
    if (port === null) {
      (0, _cliCommon.logError)('No port available.');
      return;
    }
    const config = (0, _webpack3.overrideWebpack)(await (0, _webpack2.default)(inferredMode, webpackOverrides), webpackOverrides, env, inferredMode);
    const protocol = process.env.HTTPS === 'true' ? 'https' : 'http';
    const appName = require(paths.appPackageJson).name;
    const useTypeScript = (0, _fs.existsSync)(paths.appTsConfig);
    const urls = (0, _WebpackDevServerUtils.prepareUrls)(protocol, HOST, port);
    const devSocket = (0, _helpers.getDevSocket)(_cliCommon.logWarn, _cliCommon.logError);
    const compiler = (0, _WebpackDevServerUtils.createCompiler)({
      appName,
      config,
      urls,
      useYarn,
      useTypeScript,
      webpack: _webpack.default,
      devSocket
    });
    const proxySetting = require(paths.appPackageJson).proxy;
    const proxyConfig = (0, _WebpackDevServerUtils.prepareProxy)(proxySetting, paths.appPublic, paths.publicUrlOrPath);
    const serverConfig = {
      ...(0, _webpackDevServer2.default)(proxyConfig, urls.lanUrlForConfig),
      host: HOST,
      port
    };
    const devServer = new _webpackDevServer.default(serverConfig, compiler);
    await devServer.start();
    if (env.raw.FAST_REFRESH && _semver.default.lt(react.version, '16.10.0')) {
      (0, _cliCommon.logYellow)("Fast Refresh requires React 16.10 or higher. You are using React ".concat(react.version, "."));
    }
    (0, _cliCommon.logCyan)('Starting the development server...\n');
    (0, _openBrowser.default)(urls.localUrlForBrowser);
    ['SIGINT', 'SIGTERM'].forEach(sig => {
      process.on(sig, () => {
        (0, _cliCommon.logCyan)('Stopping the development server...\n');
        devServer.stopCallback(() => process.exit());
      });
    });
    if (process.env.CI !== 'true') {
      process.stdin.on('end', () => {
        (0, _cliCommon.logCyan)('Stopping the development server...\n');
        devServer.stopCallback(() => process.exit());
      });
    }
  } catch (err) {
    if (err) {
      (0, _cliCommon.logError)(err.toString());
    }
    process.exit(1);
  }
};
exports.start = start;