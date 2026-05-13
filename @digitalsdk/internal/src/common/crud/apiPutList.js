"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiPutList = apiPutList;
var _utils = require("../utils");
function apiPutList(restService, putUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const _ref = opts || {},
    pageOffset = _ref.pageOffset;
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
    if (unwrapper && _utils.typeChecker.isPutListResponse(result)) {
      const results = result.data.map(item => unwrapper(item, result.included));
      return {
        data: results,
        ...{
          offset: pageOffset !== null && pageOffset !== void 0 ? pageOffset : 0,
          count: result.count
        },
        ...(result.total !== undefined ? {
          total: result.total
        } : {})
      };
    }
    return result;
  });
}