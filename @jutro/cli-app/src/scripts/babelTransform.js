"use strict";

const babelJest = require('babel-jest').default;
module.exports = babelJest.createTransformer({
  presets: [require.resolve('@jutro/babel-preset')],
  plugins: [],
  babelrc: false,
  configFile: false
});