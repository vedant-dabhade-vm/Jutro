"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateMockNodeModulesDir = void 0;
var _fsExtra = require("fs-extra");
var _path = require("path");
var _logging = require("./logging");
const generateMockNodeModulesDir = cwd => {
  const nodeModulesDir = (0, _path.join)(cwd, 'node_modules');
  if (!(0, _fsExtra.existsSync)(nodeModulesDir)) {
    (0, _fsExtra.mkdirSync)(nodeModulesDir, {
      recursive: true
    });
    (0, _fsExtra.mkdirSync)((0, _path.join)(nodeModulesDir, '.bin'), {
      recursive: true
    });
  } else {
    (0, _logging.log)('mock node_modules already exists');
  }
};
exports.generateMockNodeModulesDir = generateMockNodeModulesDir;