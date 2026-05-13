"use strict";
/* istanbul ignore file */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logYellowAnnouncement = exports.logYellow = exports.logWarn = exports.logSuccess = exports.logRedAnnouncement = exports.logRed = exports.logRaw = exports.logGreenAnnouncement = exports.logGreen = exports.logError = exports.logDeprecated = exports.logCyan = exports.logBoldYellow = exports.logBold = exports.logBlueBrightAnnouncement = exports.logBlueBright = exports.logInverse = exports.log = void 0;
const chalk_1 = __importDefault(require("chalk"));
const logRaw = (message) => {
    // eslint-disable-next-line no-console
    console.log(message);
};
exports.logRaw = logRaw;
const log = (message) => {
    // eslint-disable-next-line no-console
    console.log(chalk_1.default.cyanBright(message));
};
exports.log = log;
const logInverse = (message) => {
    log(chalk_1.default.inverse(message));
};
exports.logInverse = logInverse;
const logWarn = (message) => {
    // eslint-disable-next-line no-console
    chalk_1.default.yellowBright(message);
};
exports.logWarn = logWarn;
const logError = (message) => {
    // eslint-disable-next-line no-console
    console.error(chalk_1.default.redBright(message));
};
exports.logError = logError;
const logSuccess = (message) => {
    // eslint-disable-next-line no-console
    console.log(chalk_1.default.greenBright(message));
};
exports.logSuccess = logSuccess;
const announcement = (message) => `==== ${message} ====\n`;
const logGreen = (message) => log(chalk_1.default.green(message));
exports.logGreen = logGreen;
const logGreenAnnouncement = (message) => logGreen(announcement(message));
exports.logGreenAnnouncement = logGreenAnnouncement;
const logBlueBright = (message) => log(chalk_1.default.blueBright(message));
exports.logBlueBright = logBlueBright;
const logBlueBrightAnnouncement = (message) => logBlueBright(announcement(message));
exports.logBlueBrightAnnouncement = logBlueBrightAnnouncement;
const logCyan = (message) => log(chalk_1.default.cyan(message));
exports.logCyan = logCyan;
const logRed = (message) => log(chalk_1.default.red(message));
exports.logRed = logRed;
const logRedAnnouncement = (message) => logRed(announcement(message));
exports.logRedAnnouncement = logRedAnnouncement;
const logBold = (message) => log(chalk_1.default.bold(message));
exports.logBold = logBold;
const logYellow = (message) => log(chalk_1.default.yellow(message));
exports.logYellow = logYellow;
const logYellowAnnouncement = (message) => logYellow(announcement(message));
exports.logYellowAnnouncement = logYellowAnnouncement;
const logBoldYellow = (message) => log(chalk_1.default.bold.yellow(message));
exports.logBoldYellow = logBoldYellow;
const logDeprecated = (oldCommand, newCommand, purpose) => logYellow(announcement(`The ${chalk_1.default.bold(oldCommand)} command is now deprecated. If you want to ${purpose}, use the ${chalk_1.default.bold(newCommand)} command instead`));
exports.logDeprecated = logDeprecated;
