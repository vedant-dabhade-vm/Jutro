"use strict";

module.exports = function createBasic() {
  return {
    sourceType: 'unambiguous',
    presets: [[require('@babel/preset-env').default, {
      corejs: 3,
      useBuiltIns: 'entry',
      exclude: ['transform-typeof-symbol']
    }]],
    plugins: [[require('@babel/plugin-transform-runtime').default, {
      corejs: false,
      regenerator: true,
      absoluteRuntime: require.resolve('@babel/runtime/package.json'),
      version: require('@babel/runtime/package.json').version
    }]]
  };
};