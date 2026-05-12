"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiDelete = apiDelete;
var _utils = require("../utils");
function apiDelete(restService, deleteUrl, opts) {
  let accessToken = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : undefined;
  const search = (0, _utils.getSearchFromOpts)(opts);
  const url = "".concat(deleteUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.delete(url, undefined, {
    headers
  });
}