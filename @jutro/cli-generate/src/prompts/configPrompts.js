"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.configConfirmationPrompt = exports.buildThemePrompt = void 0;
var _chalk = require("chalk");
var _inquirer = require("inquirer");
var _validators = require("../validators");
const configConfirmationPrompt = async fileName => {
  const _await$prompt = await (0, _inquirer.prompt)([{
      name: 'configConfirmation',
      message: "".concat((0, _chalk.yellow)("Could not find a ".concat(fileName, "! Do you want manually configure one to proceed?"))),
      type: 'confirm',
      default: true
    }]),
    configConfirmation = _await$prompt.configConfirmation;
  return configConfirmation;
};
exports.configConfirmationPrompt = configConfirmationPrompt;
const buildThemePrompt = async () => {
  let customMappings;
  let customTransformations;
  const _await$prompt2 = await (0, _inquirer.prompt)([{
      name: 'name',
      message: 'Please provide the theme name',
      type: 'input',
      validate: _validators.validateName
    }]),
    name = _await$prompt2.name;
  const _await$prompt3 = await (0, _inquirer.prompt)([{
      name: 'inputPath',
      message: 'Please provide the expression to the theme token input path',
      type: 'input',
      default: 'src/tokens/**/*.json'
    }]),
    inputPath = _await$prompt3.inputPath;
  const _await$prompt4 = await (0, _inquirer.prompt)([{
      name: 'outputFileName',
      message: 'Please provide output file name',
      type: 'input',
      default: "".concat(name, ".css")
    }]),
    outputFileName = _await$prompt4.outputFileName;
  const _await$prompt5 = await (0, _inquirer.prompt)([{
      name: 'hasCustomMappings',
      message: 'Do you want to provide custom variable to token mapping?',
      type: 'confirm',
      default: false
    }]),
    hasCustomMappings = _await$prompt5.hasCustomMappings;
  if (hasCustomMappings) {
    const _await$prompt6 = await (0, _inquirer.prompt)([{
        name: 'customMappingsValue',
        message: 'Please provide custom variable to token mapping path',
        type: 'input'
      }]),
      customMappingsValue = _await$prompt6.customMappingsValue;
    customMappings = customMappingsValue;
  }
  const _await$prompt7 = await (0, _inquirer.prompt)([{
      name: 'hasCustomTransformations',
      message: 'Do you want to provide custom transformations?',
      type: 'confirm',
      default: false
    }]),
    hasCustomTransformations = _await$prompt7.hasCustomTransformations;
  if (hasCustomTransformations) {
    const _await$prompt8 = await (0, _inquirer.prompt)([{
        name: 'customTransformationsValue',
        message: 'Please provide custom transformations path',
        type: 'input'
      }]),
      customTransformationsValue = _await$prompt8.customTransformationsValue;
    customTransformations = customTransformationsValue;
  }
  const _await$prompt9 = await (0, _inquirer.prompt)([{
      name: 'addAnother',
      message: 'Do you want to add another theme?',
      type: 'confirm',
      default: false
    }]),
    addAnother = _await$prompt9.addAnother;
  const theme = {
    name,
    tokens: {
      'input-path': inputPath,
      'output-file-name': outputFileName,
      'custom-mappings': customMappings,
      'custom-transformations': customTransformations
    }
  };
  return {
    theme,
    addAnother
  };
};
exports.buildThemePrompt = buildThemePrompt;