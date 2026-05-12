"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getPrefixVersionRange = void 0;
const rangeToSupport = ['^', '~', '>', '>='];
const getPrefixVersionRange = packageVersion => {
  if (typeof packageVersion === 'string') {
    return rangeToSupport.find(prefix => packageVersion.startsWith(prefix));
  }
  return undefined;
};
exports.getPrefixVersionRange = getPrefixVersionRange;