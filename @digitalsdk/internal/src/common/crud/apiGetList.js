"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiGetList = apiGetList;
var _utils = require("../utils");
function apiGetList(restService, getUrl, opts, unwrapper) {
  let accessToken = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const _ref = opts || {},
    pageOffset = _ref.pageOffset;
  const url = "".concat(getUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.get(url, {
    headers
  }).then(result => {
    if (unwrapper && _utils.typeChecker.isGetListResponse(result)) {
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