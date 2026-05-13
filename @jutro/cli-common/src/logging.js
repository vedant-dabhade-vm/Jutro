"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.migrationScriptLogError = exports.migrationScriptLog = exports.migrationLog = exports.logYellowAnnouncement = exports.logYellow = exports.logWarn = exports.logSuccess = exports.logRedAnnouncement = exports.logRed = exports.logRaw = exports.logInverse = exports.logGreenAnnouncement = exports.logGreen = exports.logError = exports.logDeprecated = exports.logCyan = exports.logBoldYellow = exports.logBold = exports.logBlueBrightAnnouncement = exports.logBlueBright = exports.log = void 0;
var _chalk = _interopRequireDefault(require("chalk"));
var _CliCommonConfig = _interopRequireDefault(require("./config/CliCommonConfig"));
const logRaw = message => {
  console.log(message);
};
exports.logRaw = logRaw;
const log = message => {
  console.log("[".concat(_chalk.default.cyanBright(_CliCommonConfig.default.cliLogger), "] - ").concat(message));
};
exports.log = log;
const logInverse = message => {
  log(_chalk.default.inverse(message));
};
exports.logInverse = logInverse;
const logWarn = message => {
  console.warn(_chalk.default.yellowBright("[".concat(_CliCommonConfig.default.cliLogger, "] - ").concat(message)));
};
exports.logWarn = logWarn;
const logError = message => {
  console.error(_chalk.default.redBright("[".concat(_CliCommonConfig.default.cliLogger, "] - ").concat(message)));
};
exports.logError = logError;
const logSuccess = message => {
  console.log(_chalk.default.greenBright("[".concat(_CliCommonConfig.default.cliLogger, "] - ").concat(message)));
};
exports.logSuccess = logSuccess;
const announcement = message => "==== ".concat(message, " ====\n");
const logGreen = message => log(_chalk.default.green(message));
exports.logGreen = logGreen;
const logGreenAnnouncement = message => logGreen(announcement(message));
exports.logGreenAnnouncement = logGreenAnnouncement;
const logBlueBright = message => log(_chalk.default.blueBright(message));
exports.logBlueBright = logBlueBright;
const logBlueBrightAnnouncement = message => logBlueBright(announcement(message));
exports.logBlueBrightAnnouncement = logBlueBrightAnnouncement;
const logCyan = message => log(_chalk.default.cyan(message));
exports.logCyan = logCyan;
const logRed = message => log(_chalk.default.red(message));
exports.logRed = logRed;
const logRedAnnouncement = message => logRed(announcement(message));
exports.logRedAnnouncement = logRedAnnouncement;
const logBold = message => log(_chalk.default.bold(message));
exports.logBold = logBold;
const logYellow = message => log(_chalk.default.yellow(message));
exports.logYellow = logYellow;
const logYellowAnnouncement = message => logYellow(announcement(message));
exports.logYellowAnnouncement = logYellowAnnouncement;
const logBoldYellow = message => log(_chalk.default.bold.yellow(message));
exports.logBoldYellow = logBoldYellow;
const logDeprecated = (oldCommand, newCommand, purpose) => logYellow(announcement("The ".concat(_chalk.default.bold(oldCommand), " command is now deprecated. If you want to ").concat(purpose, ", use the ").concat(_chalk.default.bold(newCommand), " command instead")));
exports.logDeprecated = logDeprecated;
const migrationLog = (message, migrationOrigin, fromVersion, toVersion) => {
  logGreen("".concat(message, " (").concat(migrationOrigin, " ").concat(fromVersion ? "from ".concat(fromVersion, " ") : '', "to ").concat(toVersion, ")"));
};
exports.migrationLog = migrationLog;
const migrationScriptLog = message => {
  logBlueBright("Executing migration script: ".concat(message));
};
exports.migrationScriptLog = migrationScriptLog;
const migrationScriptLogError = (message, error) => {
  logError("Migration ".concat(message, " failed to execute: ").concat(error));
};
exports.migrationScriptLogError = migrationScriptLogError;