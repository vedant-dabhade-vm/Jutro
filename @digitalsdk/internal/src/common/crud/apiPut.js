"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiPut = apiPut;
var _utils = require("../utils");
function apiPut(restService, putUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(putUrl).concat(search);
  const headers = {
    [_utils.CONTENT_TYPE]: "".concat(_utils.JSON_CONTENT_TYPE, "; ").concat(_utils.CHARSET_UTF_8),
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.put(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isPutResponse(result)) {
      return unwrapper(result.data);
    }
    return result;
  });
}