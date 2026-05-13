"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.devDependencies = exports.dependencies = void 0;
var _cliCommon = require("@jutro/cli-common");
const dependencies = exports.dependencies = {
  react: _cliCommon.dependenciesVersions.react,
  'react-intl': _cliCommon.dependenciesVersions['react-intl'],
  lodash: _cliCommon.dependenciesVersions.lodash
};
const devDependencies = exports.devDependencies = {
  'prop-types': _cliCommon.dependenciesVersions['prop-types']
};