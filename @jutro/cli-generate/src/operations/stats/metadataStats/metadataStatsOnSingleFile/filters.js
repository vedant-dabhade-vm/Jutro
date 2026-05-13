"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.metadataTypeFilter = exports.metadataContentLayoutFeatureFilter = exports.metadataContentFeatureFilter = exports.datatypeFilter = exports.customComponentFilter = exports.componentFilter = exports.classNameFilter = exports.callbackFilter = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _get = _interopRequireDefault(require("lodash/get"));
const SUPPORTED_HTML_CONTAINER = new Set(['div', 'form', 'article', 'ul', 'ol', 'li']);
const SUPPORTED_HTML_ELEMENTS = new Set(['a', 'br', 'code', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'label', 'iframe', 'i', 'p', 'b', 'img', 'image', 'pre', 'span', 'div']);
const isSupportedHTMLElement = component => SUPPORTED_HTML_ELEMENTS.has(component);
const isSupportedHTMLContainer = component => SUPPORTED_HTML_CONTAINER.has(component);
const componentFilter = componentsMapJSON => object => {
  if (typeof object === 'object') {
    const simpleNamedComponentMap = componentsMapJSON.simpleNamedComponentMap,
      externals = componentsMapJSON.externals;
    return object && typeof object.component === 'string' && (!!simpleNamedComponentMap[object.component] || !!externals[object.component]);
  }
  return false;
};
exports.componentFilter = componentFilter;
const customComponentFilter = componentsMapJSON => object => {
  if (typeof object === 'object') {
    const simpleNamedComponentMap = componentsMapJSON.simpleNamedComponentMap;
    return object && typeof object.component === 'string' && !simpleNamedComponentMap[object.component] && !isSupportedHTMLElement(object.component) && !isSupportedHTMLContainer(object.component);
  }
  return false;
};
exports.customComponentFilter = customComponentFilter;
const datatypeFilter = componentsMapJSON => object => {
  if (typeof object === 'object') {
    const simpleDatatypeComponentMap = componentsMapJSON.simpleDatatypeComponentMap;
    return object && typeof object.datatype === 'string' && !!simpleDatatypeComponentMap[object.datatype];
  }
  return false;
};
exports.datatypeFilter = datatypeFilter;
const metadataTypeFilter = object => {
  if (typeof object === 'object') {
    return object && typeof object.type === 'string';
  }
  return false;
};
exports.metadataTypeFilter = metadataTypeFilter;
const metadataContentFeatureFilter = key => key === 'content';
exports.metadataContentFeatureFilter = metadataContentFeatureFilter;
const metadataContentLayoutFeatureFilter = key => key === 'contentLayout';
exports.metadataContentLayoutFeatureFilter = metadataContentLayoutFeatureFilter;
const classNameFilter = object => !!(0, _get.default)(object, ['componentProps', 'className']);
exports.classNameFilter = classNameFilter;
const callbackRegex = /^(on|render)[A-Z]/;
const callbackFilter = object => typeof object === 'object' && Object.keys(object).find(key => key.match(callbackRegex));
exports.callbackFilter = callbackFilter;