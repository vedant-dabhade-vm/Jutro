"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiGetArray = apiGetArray;
var _utils = require("../utils");
function apiGetArray(restService, getUrl, opts, unwrapper) {
  let accessToken = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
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
      return results;
    }
    return result;
  });
}