"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateName = exports.validateIssuePrefixes = exports.validateIgnoredScopes = void 0;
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
    return "Invalid name (only alphanumeric and '-', '_'s characters allowed)";
  }
  const atLeastOneLetter = /[a-zA-Z]/g;
  if (!atLeastOneLetter.test(formattedName)) {
    return 'Name must contain at least one letter.';
  }
  return true;
};
exports.validateName = validateName;
const truthy = () => true;
const validateIgnoredScopes = exports.validateIgnoredScopes = truthy;
const validateIssuePrefixes = exports.validateIssuePrefixes = truthy;