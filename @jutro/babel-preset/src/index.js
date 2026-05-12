"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
const createBasic = require('./basic');
const preventLodashFullImport = process.env.JUTRO_TOOLSET_BABEL_PREVENT_FULL_LODASH_IMPORT;
function create(api) {
  var _opts$preserveReactPr, _opts$jsxRuntime;
  let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  let env = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : undefined;
  const isEnvDevelopment = env === 'development';
  const isEnvTest = env === 'test';
  const isNotProd = isEnvDevelopment || isEnvTest;
  const keepReactPropTypes = (_opts$preserveReactPr = opts.preserveReactPropTypes) !== null && _opts$preserveReactPr !== void 0 ? _opts$preserveReactPr : false;
  const reactRuntime = (_opts$jsxRuntime = opts.jsxRuntime) !== null && _opts$jsxRuntime !== void 0 ? _opts$jsxRuntime : false;
  const basic = createBasic();
  return {
    presets: [[require('@babel/preset-react').default, {
      runtime: reactRuntime ? 'automatic' : 'classic',
      development: keepReactPropTypes ? false : isNotProd
    }], ...basic.presets, require('@babel/preset-typescript').default],
    plugins: [[require('babel-plugin-transform-imports'), {
      'lodash/fp': {
        transform: 'lodash/fp/${member}',
        preventFullImport: preventLodashFullImport !== 'false'
      },
      lodash: {
        transform: 'lodash/${member}',
        preventFullImport: preventLodashFullImport !== 'false'
      }
    }], require('babel-plugin-macros'), require('@babel/plugin-syntax-dynamic-import').default, [require('@babel/plugin-proposal-decorators').default, {
      legacy: true
    }], ...basic.plugins, [require('@babel/plugin-proposal-private-property-in-object').default, {
      loose: false
    }]],
    env: {
      development: {},
      test: {
        presets: [[require('@babel/preset-env').default, {
          targets: {
            node: 'current'
          }
        }]]
      }
    }
  };
}
module.exports = function jutroBabelPreset(api, opts) {
  const env = process.env.BABEL_ENV || process.env.NODE_ENV;
  api === null || api === void 0 ? void 0 : api.cache(true);
  return create(api, opts, env);
};