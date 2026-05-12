"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.editUsingPaths = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/es.string.replace.js");
var _semver = require("semver");
const traverse = (source, path, callback) => {
  let nestedObject = source;
  const last = path.pop();
  path.forEach(step => {
    nestedObject[step] = nestedObject[step] || {};
    nestedObject = nestedObject[step];
  });
  if (last && typeof nestedObject === 'object') {
    callback(nestedObject, last);
  }
};
const editUsingPaths = (source, depsPaths, pkgsPaths, modification) => {
  for (const path of depsPaths) {
    traverse(source, path, (nestedObject, last) => {
      if (!(modification !== null && modification !== void 0 && modification.match) || (0, _semver.intersects)(nestedObject[last], modification === null || modification === void 0 ? void 0 : modification.match)) {
        nestedObject[last] = modification === null || modification === void 0 ? void 0 : modification.replace;
      }
    });
  }
  for (const path of pkgsPaths) {
    traverse(source, path, (nestedObject, last) => {
      if (!(modification !== null && modification !== void 0 && modification.match) || (0, _semver.intersects)(nestedObject[last].version, modification === null || modification === void 0 ? void 0 : modification.match)) {
        nestedObject[last].version = modification === null || modification === void 0 ? void 0 : modification.replace;
        nestedObject[last].resolved = undefined;
        nestedObject[last].integrity = undefined;
      }
    });
  }
  return source;
};
exports.editUsingPaths = editUsingPaths;