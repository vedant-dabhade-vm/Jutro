"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.buildThemes = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _path = require("path");
var _designTokens = require("@jutro/design-tokens");
const buildThemes = async (themesConfig, appId) => {
  const promises = [];
  for (const _ref of Object.entries(themesConfig)) {
    var _ref2 = (0, _slicedToArray2.default)(_ref, 2);
    const themeConfig = _ref2[1];
    const theme = themeConfig.tokens;
    if (theme && theme['input-path'] && theme['output-file-name']) {
      let selector = '.themeRoot, .themeRoot.dynamicRoot';
      if (appId) {
        selector = ".".concat(appId, " .themeRoot, .").concat(appId, ".themeRoot, .").concat(appId, ".themeRoot.dynamicRoot");
      }
      const config = {
        source: theme['input-path'].split(','),
        platforms: {
          css: {
            files: [{
              destination: (0, _path.join)('src', 'assets', theme['output-file-name']),
              format: 'css/sorted-variables',
              options: {
                selector
              }
            }],
            transforms: _designTokens.availableTransforms
          }
        }
      };
      promises.push((0, _designTokens.build)({
        config,
        customTransformsPath: theme['custom-transformations'],
        customVariableToTokenMapPath: theme['custom-mappings']
      }));
    }
  }
  await Promise.all(promises);
};
exports.buildThemes = buildThemes;