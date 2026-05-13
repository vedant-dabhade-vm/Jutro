"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.lighthouseGenerator = void 0;
var _url = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/url"));
var _fsExtra = require("fs-extra");
var _nodeVm = _interopRequireDefault(require("node:vm"));
var _path = require("path");
var _puppeteer = _interopRequireDefault(require("puppeteer"));
var _cliCommon = require("@jutro/cli-common");
var PLConfig = _interopRequireWildcard(require("../config"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
async function generateReport(report, output, outputDirFlag) {
  const outputFilename = 'lhreport';
  const outputDir = outputDirFlag || (0, _path.join)(process.cwd(), '.lighthouse');
  const reportPath = (0, _path.join)(outputDir, "".concat(outputFilename, ".").concat(output));
  (0, _cliCommon.log)("Writing report file '".concat(reportPath, "'"));
  (0, _fsExtra.outputFileSync)(reportPath, report);
}
const lighthouseGenerator = async (url, configFlag, outputFlag, outputDirFlag, loginScriptPath, username, password) => {
  var _configJSON$settings;
  let currentOpenUrl = url;
  const configJSON = PLConfig.load(configFlag);
  const browser = await _puppeteer.default.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  if (loginScriptPath || username) {
    const defaultLoginScript = "\n            const page = await browser.newPage();\n            await page.goto('".concat(url, "');\n            const usernameInput = 'input[name=\"username\"]';\n            const passwordInput = 'input[name=\"password\"]';\n            await page.waitForSelector(usernameInput);\n            await page.type(usernameInput, username);\n            await page.keyboard.press('Enter');\n            await page.waitForSelector(passwordInput);\n            await page.type(usernameInput, username);\n            await page.type(passwordInput, password);\n            await page.keyboard.press('Enter');\n            return await page.url();\n        ");
    const loginScript = loginScriptPath ? (0, _fsExtra.readFileSync)(loginScriptPath).toString() : defaultLoginScript;
    const fullScript = new _nodeVm.default.Script("(async (browser, username, password) => { \n            ".concat(loginScript, "\n        })(browser, username, password)"));
    currentOpenUrl = await fullScript.runInContext(_nodeVm.default.createContext({
      browser,
      username,
      password
    }));
  }
  const lighthouse = require('lighthouse/core/index.cjs');
  const output = outputFlag || ((_configJSON$settings = configJSON.settings) === null || _configJSON$settings === void 0 ? void 0 : _configJSON$settings.output) || 'html';
  const runnerResult = await lighthouse(currentOpenUrl, {
    logLevel: 'silent',
    output,
    port: Number(new _url.default(browser.wsEndpoint()).port)
  }, configJSON);
  if (!runnerResult) {
    return;
  }
  generateReport(runnerResult.report, output, outputDirFlag);
  await browser.close();
};
exports.lighthouseGenerator = lighthouseGenerator;