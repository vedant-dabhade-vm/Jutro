"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "CHARSET_UTF_8", {
  enumerable: true,
  get: function () {
    return _constants.CHARSET_UTF_8;
  }
});
Object.defineProperty(exports, "CONTENT_TYPE", {
  enumerable: true,
  get: function () {
    return _constants.CONTENT_TYPE;
  }
});
Object.defineProperty(exports, "JSON_CONTENT_TYPE", {
  enumerable: true,
  get: function () {
    return _constants.JSON_CONTENT_TYPE;
  }
});
Object.defineProperty(exports, "createGenericAction", {
  enumerable: true,
  get: function () {
    return _apiHelpers.createGenericAction;
  }
});
Object.defineProperty(exports, "getSearchFromOpts", {
  enumerable: true,
  get: function () {
    return _apiHelpers.getSearchFromOpts;
  }
});
exports.typeChecker = void 0;
Object.defineProperty(exports, "unwrap", {
  enumerable: true,
  get: function () {
    return _apiHelpers.unwrap;
  }
});
Object.defineProperty(exports, "unwrapWithinArray", {
  enumerable: true,
  get: function () {
    return _apiHelpers.unwrapWithinArray;
  }
});
Object.defineProperty(exports, "wrapInclusions", {
  enumerable: true,
  get: function () {
    return _apiHelpers.wrapInclusions;
  }
});
var _apiHelpers = require("./apiHelpers");
var _constants = require("./constants");
var typeChecker = _interopRequireWildcard(require("./typeCheckUtil"));
exports.typeChecker = typeChecker;
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }