"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.listApplicationDirectories = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _fs = require("fs");
var _path = require("path");
const listApplicationDirectories = projectPath => {
  if (isApplicationDirectory(projectPath)) {
    return [projectPath, ...traverseDirectory(projectPath)];
  }
  return traverseDirectory(projectPath);
};
exports.listApplicationDirectories = listApplicationDirectories;
const isApplicationDirectory = directoryPath => {
  const packageJsonPath = (0, _path.join)(directoryPath, 'package.json');
  return (0, _fs.existsSync)(packageJsonPath) && (0, _fs.statSync)(packageJsonPath).isFile();
};
const traverseDirectory = dir => {
  const items = (0, _fs.readdirSync)(dir);
  return items.reduce((result, item) => {
    const itemPath = (0, _path.join)(dir, item);
    if ((0, _fs.statSync)(itemPath).isDirectory() && (0, _path.basename)(itemPath) !== 'node_modules') {
      if (isApplicationDirectory(itemPath)) {
        return [...result, itemPath];
      }
      return [...result, ...traverseDirectory(itemPath)];
    }
    return result;
  }, []);
};