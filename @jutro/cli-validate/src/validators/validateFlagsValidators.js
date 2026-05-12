"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateUrl = void 0;
const validateUrl = applicationUrl => {
  if (!applicationUrl) {
    return null;
  }
  const applicationUrlRegex = /^(https?):\/\/[^\s$.?#].[^\s]*$/;
  if (!applicationUrlRegex.test(applicationUrl)) {
    return 'Invalid application url format, please provide valid url';
  }
  return true;
};
exports.validateUrl = validateUrl;