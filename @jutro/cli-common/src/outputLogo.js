"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.outputLogo = exports.jutroLogo = exports.defaultFigletFont = void 0;
var _figlet = require("figlet");
var _CliCommonConfig = _interopRequireDefault(require("./config/CliCommonConfig"));
var _logging = require("./logging");
const defaultFigletFont = exports.defaultFigletFont = 'Larry 3D 2';
const jutroLogo = () => (0, _figlet.textSync)(_CliCommonConfig.default.cliLogo, {
  font: validFont(_CliCommonConfig.default.cliLogoFont) || defaultFigletFont
});
exports.jutroLogo = jutroLogo;
const outputLogo = () => {
  (0, _logging.logRaw)(jutroLogo());
};
exports.outputLogo = outputLogo;
const validFont = font => {
  const validFonts = (0, _figlet.fontsSync)();
  if (font && validFonts.includes(font)) {
    return font;
  }
  return undefined;
};