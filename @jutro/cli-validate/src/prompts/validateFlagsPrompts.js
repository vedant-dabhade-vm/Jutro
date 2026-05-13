"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.migrationsDirectoryPrompt = exports.lighthouseOutputDirectoryPrompt = exports.applicationUrlPrompt = void 0;
var _inquirer = require("inquirer");
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _validators = require("../validators");
const lighthouseOutputDirectoryPrompt = async () => {
  const _await$prompt = await (0, _inquirer.prompt)([{
      name: 'outputDirectory',
      message: 'Please provide the output directory for lighthouse report',
      default: (0, _path.join)(_process.default.cwd(), 'lighthouse'),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    outputDirectory = _await$prompt.outputDirectory;
  return outputDirectory;
};
exports.lighthouseOutputDirectoryPrompt = lighthouseOutputDirectoryPrompt;
const applicationUrlPrompt = async () => {
  const _await$prompt2 = await (0, _inquirer.prompt)([{
      name: 'appUrl',
      message: 'Please provide the application url',
      default: 'http://localhost:3001/',
      type: 'input',
      validate: _validators.validateUrl
    }]),
    appUrl = _await$prompt2.appUrl;
  return appUrl;
};
exports.applicationUrlPrompt = applicationUrlPrompt;
const migrationsDirectoryPrompt = async () => {
  const _await$prompt3 = await (0, _inquirer.prompt)([{
      name: 'migrationsDir',
      message: 'Please provide the migrations directory',
      default: (0, _path.join)('packages', 'migrations'),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    migrationsDir = _await$prompt3.migrationsDir;
  return migrationsDir;
};
exports.migrationsDirectoryPrompt = migrationsDirectoryPrompt;