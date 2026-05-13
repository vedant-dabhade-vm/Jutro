"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.svgGwIconLoaderRule = exports.json5Loader = void 0;
var _json = _interopRequireDefault(require("json5"));
const json5Loader = exports.json5Loader = {
  test: /\.json5$/,
  type: 'json',
  parser: {
    parse: _json.default.parse
  }
};
const svgGwIconLoaderRule = exports.svgGwIconLoaderRule = {
  test: /.*(gw|cust)-[^/\\]*\.svg$/,
  use: [{
    loader: require.resolve('svg-sprite-loader')
  }, require.resolve('svgo-loader')]
};