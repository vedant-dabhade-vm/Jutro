"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getMetadataFromFile = void 0;
var _fsExtra = require("fs-extra");
var _json = require("json5");
var _path = _interopRequireDefault(require("path"));
const getMetadataFromFile = projectPath => file => {
  const filePath = _path.default.resolve(projectPath, file);
  if ((0, _fsExtra.existsSync)(filePath)) {
    return (0, _json.parse)((0, _fsExtra.readFileSync)(filePath).toString());
  }
  return {};
};
exports.getMetadataFromFile = getMetadataFromFile;