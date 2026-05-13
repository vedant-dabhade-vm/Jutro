"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.apiPostBulk = apiPostBulk;
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/objectWithoutProperties"));
var _utils = require("../utils");
const _excluded = ["responses", "selections"];
function apiPostBulk(restService, postUrl, payload, opts, unwrapper) {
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
    if (unwrapper && _utils.typeChecker.isBulkResponses(result)) {
      const responses = result.responses,
        selections = result.selections,
        rest = (0, _objectWithoutProperties2.default)(result, _excluded);
      return {
        ...(responses ? {
          responses: (0, _utils.unwrapWithinArray)(responses, unwrapper)
        } : null),
        ...(selections ? {
          selections: (0, _utils.unwrapWithinArray)(selections, unwrapper)
        } : null),
        ...rest
      };
    }
    return result;
  });
}