"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _fsExtra = require("fs-extra");
var _glob = require("glob");
var _handlebars = _interopRequireDefault(require("handlebars"));
var _capitalize = _interopRequireDefault(require("lodash/capitalize"));
var _kebabCase = _interopRequireDefault(require("lodash/kebabCase"));
var _lowerCase = _interopRequireDefault(require("lodash/lowerCase"));
var _lowerFirst = _interopRequireDefault(require("lodash/lowerFirst"));
var _toLower = _interopRequireDefault(require("lodash/toLower"));
var _trimStart = _interopRequireDefault(require("lodash/trimStart"));
var _upperFirst = _interopRequireDefault(require("lodash/upperFirst"));
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
var _typesCli = require("@jutro/types-cli");
const generator = (type, replacements) => {
  if (!Object.values(_typesCli.GeneratorTypesEnum).includes(type)) {
    throw new Error("\"".concat(type, "\" is not a valid page type."));
  }
  const templatesPath = (0, _path.resolve)(require.resolve('@jutro/cli-generate'), "../../assets/templates/components/".concat(type));
  const templates = (0, _glob.sync)((0, _path.join)(templatesPath, '**', '*.handlebars'));
  let config = {
    filename: ''
  };
  _handlebars.default.registerHelper({
    upperFirst: _upperFirst.default,
    lowerFirst: _lowerFirst.default,
    lowerCase: _lowerCase.default,
    toLower: _toLower.default,
    kebabCase: _kebabCase.default,
    sentenceCase: str => (0, _capitalize.default)((0, _lowerCase.default)(str)),
    templateConfig: str => {
      try {
        config = JSON.parse(str.fn(replacements));
      } catch (e) {
        (0, _cliCommon.logError)("Template config is not a valid JSON ".concat(e));
      }
      return '';
    }
  });
  templates.forEach(templateFileName => {
    const template = (0, _fsExtra.readFileSync)(templateFileName, {
      encoding: 'utf8'
    });
    const compiledTemplate = _handlebars.default.compile(template, {
      noEscape: true
    });
    const generatedFile = compiledTemplate(replacements);
    (0, _fsExtra.outputFileSync)("".concat(replacements.outputdir, "/").concat(config.filename), (0, _trimStart.default)(generatedFile));
    (0, _cliCommon.logGreen)("Successfully created file: '".concat(config.filename, "'"));
  });
};
var _default = exports.default = generator;