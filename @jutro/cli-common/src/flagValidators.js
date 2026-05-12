"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateWriteablePath = exports.validateVersion = exports.validateUrl = exports.validateProjectPath = exports.validatePath = exports.validateNodeModulesPath = exports.validateName = exports.validateEmail = exports.customRegexValidation = void 0;
var _url = _interopRequireDefault(require("@babel/runtime-corejs3/core-js-stable/url"));
var _fs = require("fs");
var _semver = _interopRequireDefault(require("semver"));
const validatePath = path => {
  if (!path) {
    return null;
  }
  const validPath = /^[a-z0-9-_@:.\\/]+$/i;
  if (!validPath.test(path)) {
    return "Invalid path (only alphanumeric and '-', '_', '@', '.', ':', '/', '\\' characters allowed)";
  }
  return true;
};
exports.validatePath = validatePath;
const validateNodeModulesPath = path => {
  if (!path) {
    return null;
  }
  const validPath = /^[a-z0-9-_@:.\\/]+$/i;
  if (!validPath.test(path)) {
    return "Invalid path (only alphanumeric and '-', '_', '@', '.', ':', '/', '\\' characters allowed)";
  }
  if (!path.startsWith('node_modules')) {
    return "Path must start with 'node_modules'";
  }
  return true;
};
exports.validateNodeModulesPath = validateNodeModulesPath;
const validateProjectPath = path => {
  if (!path) {
    return null;
  }
  if (!(0, _fs.existsSync)(path)) {
    return "Project path '".concat(path, "' does not exist");
  }
  return true;
};
exports.validateProjectPath = validateProjectPath;
const validateWriteablePath = path => {
  const validPath = validatePath(path);
  if (validPath === true) {
    try {
      (0, _fs.accessSync)(path, _fs.constants.W_OK);
      return true;
    } catch (err) {
      return "Cannot write to ".concat(path, ": location does not exist or is not writeable");
    }
  }
  return validPath;
};
exports.validateWriteablePath = validateWriteablePath;
const validateVersion = version => {
  if (!version) {
    return null;
  }
  const validPath = _semver.default.valid(version);
  if (!validPath) {
    return 'Version not valid. Should be a valid semantic version';
  }
  return true;
};
exports.validateVersion = validateVersion;
const validateName = name => {
  if (!name) {
    return null;
  }
  const formattedName = String(name).trim();
  if (formattedName.length === 0 || !name) {
    return 'Name cannot be blank.';
  }
  const validCharacters = /^[a-z0-9-_]+$/i;
  if (!validCharacters.test(formattedName)) {
    return "Invalid component name (only alphanumeric and '-', '_'s characters allowed)";
  }
  const atLeastOneLetter = /[a-zA-Z]/g;
  if (!atLeastOneLetter.test(formattedName)) {
    return 'Name must contain at least one letter.';
  }
  return true;
};
exports.validateName = validateName;
const validateEmail = email => {
  if (!email) {
    return false;
  }
  const errorMessage = 'Please enter a valid email';
  const tester = /^[-!#$%&'*+/0-9=?A-Z^_a-z`{|}~](\.?[-!#$%&'*+/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/;
  const emailParts = email.split('@');
  if (emailParts.length !== 2) {
    return errorMessage;
  }
  const account = emailParts[0];
  const address = emailParts[1];
  if (account.length > 64) {
    return errorMessage;
  }
  if (address.length > 255) {
    return errorMessage;
  }
  const domainParts = address.split('.');
  if (domainParts.some(part => part.length > 63)) {
    return errorMessage;
  }
  if (!tester.test(email)) {
    return errorMessage;
  }
  return true;
};
exports.validateEmail = validateEmail;
const customRegexValidation = _ref => {
  let value = _ref.value,
    regex = _ref.regex,
    errorMessage = _ref.errorMessage;
  if (!value) {
    return null;
  }
  if (!regex.test(value)) {
    return errorMessage;
  }
  return true;
};
exports.customRegexValidation = customRegexValidation;
const validateUrl = _ref2 => {
  let value = _ref2.value,
    errorMessage = _ref2.errorMessage,
    _ref2$httpProtocolOnl = _ref2.httpProtocolOnly,
    httpProtocolOnly = _ref2$httpProtocolOnl === void 0 ? true : _ref2$httpProtocolOnl;
  if (!value) {
    return null;
  }
  try {
    const newUrl = new _url.default(value);
    if (httpProtocolOnly) {
      return ['http:', 'https:'].includes(newUrl.protocol) ? true : errorMessage;
    }
    return true;
  } catch (err) {
    return errorMessage;
  }
};
exports.validateUrl = validateUrl;