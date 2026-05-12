"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.forceResolutions = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _child_process = require("child_process");
var _fs = require("fs");
var _path = require("path");
var _cliCommon = require("@jutro/cli-common");
var _checkIfFileExists = require("./checkIfFileExists");
var _editUsingPaths = require("./editUsingPaths");
var _findKeyPaths2 = require("./findKeyPaths");
const SPAWN_OPTIONS = {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname,
  env: {
    ...process.env,
    npm_config_engine_strict: 'false'
  }
};
const forceResolutions = async () => {
  var _originalEnv$npm_exec, _originalEnv$npm_conf, _originalEnv$npm_comm;
  if (!process.env.original_env) {
    (0, _cliCommon.logYellow)('Skipping custom force resolution script because original_env environment variable was not set. Please set original_env value to process.env when invoking @jutro/cli-npm-preinstall package via npx');
    return;
  }
  const originalEnv = JSON.parse(process.env.original_env);
  const hasNpm = originalEnv === null || originalEnv === void 0 ? void 0 : (_originalEnv$npm_exec = originalEnv.npm_execpath) === null || _originalEnv$npm_exec === void 0 ? void 0 : _originalEnv$npm_exec.includes('npm');
  const isCI = (originalEnv === null || originalEnv === void 0 ? void 0 : (_originalEnv$npm_conf = originalEnv.npm_config_refer) === null || _originalEnv$npm_conf === void 0 ? void 0 : _originalEnv$npm_conf.includes('ci')) || (originalEnv === null || originalEnv === void 0 ? void 0 : (_originalEnv$npm_comm = originalEnv.npm_command) === null || _originalEnv$npm_comm === void 0 ? void 0 : _originalEnv$npm_comm.includes('ci'));
  if (!hasNpm) {
    (0, _cliCommon.logYellow)('Skipping custom force resolution script as yarn supports it by default');
    return;
  }
  if (isCI) {
    (0, _cliCommon.logYellow)('Skipping custom force resolution script as npm ci should not modify package-lock.json file');
    return;
  }
  const currentWorkingDirectory = process.cwd();
  const defaultPackageLockJsonPath = (0, _path.join)(currentWorkingDirectory, 'package-lock.json');
  const defaultPackageJsonPath = (0, _path.join)(currentWorkingDirectory, 'package.json');
  const packageLockJsonExists = await (0, _checkIfFileExists.checkIfFileExists)(defaultPackageLockJsonPath);
  if (!packageLockJsonExists) {
    (0, _child_process.spawnSync)('npm', ['install', '--package-lock-only', '--ignore-scripts', '--no-audit'], SPAWN_OPTIONS);
  }
  const packageJSON = await _fs.promises.readFile(defaultPackageJsonPath);
  const packageLockJSON = await _fs.promises.readFile(defaultPackageLockJsonPath);
  const packageJSONContent = JSON.parse(packageJSON.toString());
  let packageLockJSONContent = JSON.parse(packageLockJSON.toString());
  const resolutions = packageJSONContent.resolutions;
  (0, _cliCommon.logBlueBright)('Applying forced resolutions');
  if (!resolutions) {
    (0, _cliCommon.logYellow)('No resolutions found in package.json');
    return;
  }
  Object.keys(resolutions).forEach(resolution => {
    const _resolution$split = resolution.split('@npm:'),
      _resolution$split2 = (0, _slicedToArray2.default)(_resolution$split, 2),
      resolutionPackage = _resolution$split2[0],
      resolutionFromVersion = _resolution$split2[1];
    const resolutionToVersion = resolutions[resolution];
    const _findKeyPaths = (0, _findKeyPaths2.findKeyPaths)(packageLockJSONContent, resolutionPackage),
      depsPaths = _findKeyPaths.depsPaths,
      pkgsPaths = _findKeyPaths.pkgsPaths;
    packageLockJSONContent = (0, _editUsingPaths.editUsingPaths)(packageLockJSONContent, depsPaths, pkgsPaths, {
      match: resolutionFromVersion,
      replace: resolutionToVersion
    });
    (0, _cliCommon.logBlueBright)("".concat(resolution, " => ").concat(resolutions[resolution]));
  });
  await _fs.promises.writeFile(defaultPackageLockJsonPath, JSON.stringify(packageLockJSONContent, null, 2));
  (0, _cliCommon.logBlueBright)('Finished applying forced resolutions');
  (0, _child_process.spawnSync)('npm', ['install', '--ignore-scripts'], {
    stdio: 'inherit',
    shell: true,
    cwd: currentWorkingDirectory,
    env: {
      ...process.env
    }
  });
};
exports.forceResolutions = forceResolutions;