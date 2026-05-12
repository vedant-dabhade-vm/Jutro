"use strict";

const Module = require('module');
Module._resolveFilename = (original => function (request) {
  if (request === 'eslint-plugin-jutro-platform') {
    return require.resolve('./plugins/eslint-plugin-jutro-platform');
  }
  return original.apply(this, arguments);
})(Module._resolveFilename);
module.exports = {
  extends: [require.resolve('@jutro/build-tools/eslint-strict-config/index')],
  plugins: ['eslint-plugin-jutro-platform'],
  rules: {
    'react/prop-types': ['error'],
    'max-params': ['warn', 3],
    'jutro-platform/metadata-jsx-i18n': 'error'
  }
};