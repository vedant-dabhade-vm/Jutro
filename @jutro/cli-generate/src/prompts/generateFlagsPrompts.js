"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.workDirectoryPrompt = exports.wizardNamePrompt = exports.versionPrompt = exports.pathToComponentMapPrompt = exports.pathToAppRoutesPrompt = exports.pageTypePrompt = exports.pagePathPrompt = exports.pageNamePrompt = exports.packageConfirmationPrompt = exports.issuePrefixesPrompt = exports.ignoredScopePrompt = exports.formNamePrompt = exports.forAllTagsPrompt = exports.componentPathPrompt = exports.componentNamePrompt = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _chalk = require("chalk");
var _fs = _interopRequireDefault(require("fs"));
var _inquirer = require("inquirer");
var _path = require("path");
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
var _validators = require("../validators");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const getDefaultAppPath = () => {
  const appTsxPath = (0, _path.join)('src', 'app', 'App.tsx');
  if (_fs.default.existsSync(appTsxPath)) {
    return appTsxPath;
  }
  return (0, _path.join)('src', 'app', 'App.js');
};
const packageConfirmationPrompt = async () => {
  const _await$prompt = await (0, _inquirer.prompt)([{
      name: 'packageConfirmation',
      message: "".concat((0, _chalk.yellow)('Could not parse the Jutro application version'), ", are you sure you want to continue?"),
      type: 'confirm',
      default: true
    }]),
    packageConfirmation = _await$prompt.packageConfirmation;
  return packageConfirmation;
};
exports.packageConfirmationPrompt = packageConfirmationPrompt;
const componentNamePrompt = async () => {
  const _await$prompt2 = await (0, _inquirer.prompt)([{
      name: 'name',
      message: 'Please provide the name of the new component',
      type: 'input',
      validate: _cliCommon.validateName
    }]),
    name = _await$prompt2.name;
  return name;
};
exports.componentNamePrompt = componentNamePrompt;
const formNamePrompt = async () => {
  const _await$prompt3 = await (0, _inquirer.prompt)([{
      name: 'name',
      message: 'Please provide the name of the new form component',
      type: 'input',
      validate: _cliCommon.validateName
    }]),
    name = _await$prompt3.name;
  return name;
};
exports.formNamePrompt = formNamePrompt;
const pageNamePrompt = async () => {
  const _await$prompt4 = await (0, _inquirer.prompt)([{
      name: 'name',
      message: 'Please provide the name of the new page component',
      type: 'input',
      validate: _cliCommon.validateName
    }]),
    name = _await$prompt4.name;
  return name;
};
exports.pageNamePrompt = pageNamePrompt;
const wizardNamePrompt = async () => {
  const _await$prompt5 = await (0, _inquirer.prompt)([{
      name: 'name',
      message: 'Please provide the name of the new wizard component',
      type: 'input',
      validate: _cliCommon.validateName
    }]),
    name = _await$prompt5.name;
  return name;
};
exports.wizardNamePrompt = wizardNamePrompt;
const componentPathPrompt = async () => {
  const _await$prompt6 = await (0, _inquirer.prompt)([{
      name: 'path',
      message: 'Please provide the path for the component',
      default: (0, _path.join)(_process.default.cwd(), 'src', 'components'),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    path = _await$prompt6.path;
  return path;
};
exports.componentPathPrompt = componentPathPrompt;
const workDirectoryPrompt = async () => {
  const _await$prompt7 = await (0, _inquirer.prompt)([{
      name: 'workDir',
      message: 'Please provide the path of the directory with the git repository',
      default: _process.default.cwd(),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    workDir = _await$prompt7.workDir;
  return workDir;
};
exports.workDirectoryPrompt = workDirectoryPrompt;
const versionPrompt = async () => {
  const packageJsonFile = (0, _path.join)(_process.default.cwd(), 'package.json');
  const _await$import = await Promise.resolve("".concat(packageJsonFile)).then(s => _interopRequireWildcard(require(s))),
    version = _await$import.version;
  const _await$prompt8 = await (0, _inquirer.prompt)([{
      name: 'forVersion',
      message: 'Please provide the package version for the changelog',
      default: version,
      type: 'input',
      validate: _cliCommon.validateVersion
    }]),
    forVersion = _await$prompt8.forVersion;
  return forVersion;
};
exports.versionPrompt = versionPrompt;
const ignoredScopePrompt = async () => {
  const _await$prompt9 = await (0, _inquirer.prompt)([{
      name: 'ignoredScopes',
      message: 'Please provide the comma separated scopes which you want to exclude from the changelog',
      default: 'None',
      type: 'input',
      validate: _validators.validateIgnoredScopes
    }]),
    ignoredScopes = _await$prompt9.ignoredScopes;
  return ignoredScopes;
};
exports.ignoredScopePrompt = ignoredScopePrompt;
const issuePrefixesPrompt = async () => {
  const _await$prompt10 = await (0, _inquirer.prompt)([{
      name: 'issuePrefixes',
      message: 'Please provide the comma separated issue prefixes which you want to include in the changelog',
      default: 'Default',
      type: 'input',
      validate: _validators.validateIssuePrefixes
    }]),
    issuePrefixes = _await$prompt10.issuePrefixes;
  return issuePrefixes;
};
exports.issuePrefixesPrompt = issuePrefixesPrompt;
const forAllTagsPrompt = async () => {
  const _await$prompt11 = await (0, _inquirer.prompt)([{
      name: 'forAllTags',
      message: 'Do you want to generate changelog for all the git tags?',
      default: false,
      type: 'confirm'
    }]),
    forAllTags = _await$prompt11.forAllTags;
  return forAllTags;
};
exports.forAllTagsPrompt = forAllTagsPrompt;
const pagePathPrompt = async () => {
  const _await$prompt12 = await (0, _inquirer.prompt)([{
      name: 'path',
      message: 'Please provide the path for pages',
      default: (0, _path.join)('src', 'pages'),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    path = _await$prompt12.path;
  return path;
};
exports.pagePathPrompt = pagePathPrompt;
const pathToComponentMapPrompt = async () => {
  const _await$prompt13 = await (0, _inquirer.prompt)([{
      name: 'pathToComponentMap',
      message: 'Please provide the path to the file with your componentMap',
      default: getDefaultAppPath(),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    pathToComponentMap = _await$prompt13.pathToComponentMap;
  return pathToComponentMap;
};
exports.pathToComponentMapPrompt = pathToComponentMapPrompt;
const pathToAppRoutesPrompt = async () => {
  const _await$prompt14 = await (0, _inquirer.prompt)([{
      name: 'pathToAppRoutes',
      message: 'Please provide the path to the metadata file containing the app routes',
      default: (0, _path.join)('src', 'app', 'App.config.json5'),
      type: 'input',
      validate: _cliCommon.validatePath
    }]),
    pathToAppRoutes = _await$prompt14.pathToAppRoutes;
  return pathToAppRoutes;
};
exports.pathToAppRoutesPrompt = pathToAppRoutesPrompt;
const pageTypePrompt = async () => {
  const _await$prompt15 = await (0, _inquirer.prompt)([{
      name: 'pageType',
      message: 'Please select the type of component for your page',
      default: 'component',
      type: 'list',
      choices: ['component', 'form', 'wizard']
    }]),
    pageType = _await$prompt15.pageType;
  return pageType;
};
exports.pageTypePrompt = pageTypePrompt;