"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.devDependencies = exports.dependencies = void 0;
var _cliCommon = require("@jutro/cli-common");
const dependencies = exports.dependencies = {
  react: _cliCommon.dependenciesVersions.react,
  'react-router-dom': _cliCommon.dependenciesVersions['react-router-dom'],
  lodash: _cliCommon.dependenciesVersions.lodash,
  '@jutro/wizard-next': (0, _cliCommon.getJutroVersion)()
};
const devDependencies = exports.devDependencies = {
  'prop-types': _cliCommon.dependenciesVersions['prop-types']
};