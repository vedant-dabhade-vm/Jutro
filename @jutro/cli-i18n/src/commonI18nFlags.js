"use strict";

var _flagsInstanceProperty2 = require("@babel/runtime-corejs3/core-js-stable/instance/flags");
var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.commonFlags = void 0;
var _flags = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/instance/flags"));
var _command = require("@oclif/command");
var _cliCommon = require("@jutro/cli-common");
const commonFlags = exports.commonFlags = {
  ...(0, _flags.default)(_cliCommon.BaseCommand),
  metadataFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'm',
    description: 'Defines the file name pattern for your metadata JSON files',
    default: 'src/**/*.{metadata,config}.json5'
  }),
  jsxFileNamePattern: _flagsInstanceProperty2(_command).string({
    char: 'j',
    description: 'Defines the file name pattern of your JSX files',
    default: 'src/**/*.{ts,tsx,js,jsx}'
  }),
  translationOutputDir: _flagsInstanceProperty2(_command).string({
    char: 'o',
    description: 'Defines where the output messages combining default translations and extracted translations are stored',
    default: 'src/i18n'
  }),
  fileNameIgnorePattern: _flagsInstanceProperty2(_command).string({
    description: 'Comma separated list of filename patterns to ignore',
    default: (0, _cliCommon.ignorePatterns)().join(',')
  })
};