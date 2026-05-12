"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiPatch = apiPatch;
exports.apiPatchDocument = apiPatchDocument;
var _utils = require("../utils");
function apiPatch(restService, patchUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(patchUrl).concat(search);
  const headers = {
    [_utils.CONTENT_TYPE]: "".concat(_utils.JSON_CONTENT_TYPE, "; ").concat(_utils.CHARSET_UTF_8),
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.patch(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isPatchResponse(result)) {
      return unwrapper(result.data, undefined, undefined);
    }
    return result;
  });
}
function apiPatchDocument(restService, patchUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(patchUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.patch(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isPatchResponse(result)) {
      return unwrapper(result.data, undefined, undefined);
    }
    return result;
  });
}