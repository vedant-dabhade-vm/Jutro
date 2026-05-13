"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getLocalIdentHelper = void 0;
require("core-js/modules/es.string.replace.js");
var _loaderUtils = _interopRequireDefault(require("loader-utils"));
var _path = _interopRequireDefault(require("path"));
const getLocalIdentHelper = (loaderContext, localIdentName, localName, options) => {
  const identOptions = {
    ...options,
    context: options.context || loaderContext.rootContext
  };
  const request = _path.default.relative(identOptions.context, loaderContext.resourcePath).replace(/\\/g, '/');
  identOptions.content = "".concat(identOptions.hashPrefix).concat(request, "+").concat(localName);
  const filteredLocalIdent = localIdentName.replace(/\[local\]/gi, localName);
  const hash = _loaderUtils.default.interpolateName(loaderContext, filteredLocalIdent, identOptions);
  return hash.replace(/.module/g, '').replace(/'[^a-zA-Z0-9\\-_\u00A0-\uFFFF]'/g, '-').replace(/^((-?[0-9])|--)/, '_$1');
};
exports.getLocalIdentHelper = getLocalIdentHelper;