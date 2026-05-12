"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiPostCreate = apiPostCreate;
exports.apiPostCreateDocument = apiPostCreateDocument;
var _utils = require("../utils");
function apiPostCreate(restService, postUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(postUrl).concat(search);
  const headers = {
    [_utils.CONTENT_TYPE]: "".concat(_utils.JSON_CONTENT_TYPE, "; ").concat(_utils.CHARSET_UTF_8),
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.post(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isPostResponse(result)) {
      return unwrapper(result.data);
    }
    return result;
  });
}
function apiPostCreateDocument(restService, postUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(postUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.post(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isPostResponse(result)) {
      return unwrapper(result.data);
    }
    return result;
  });
}