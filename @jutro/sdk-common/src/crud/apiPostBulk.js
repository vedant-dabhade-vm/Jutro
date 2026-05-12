import _objectWithoutProperties from "@babel/runtime-corejs3/helpers/objectWithoutProperties";
const _excluded = ["responses", "selections"];
import { CHARSET_UTF_8, CONTENT_TYPE, getSearchFromOpts, JSON_CONTENT_TYPE, typeChecker, unwrapWithinArray } from '../utils';
export function apiPostBulk(restService, postUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = getSearchFromOpts(opts);
  const url = "".concat(postUrl).concat(search);
  const headers = {
    [CONTENT_TYPE]: "".concat(JSON_CONTENT_TYPE, "; ").concat(CHARSET_UTF_8),
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.post(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && typeChecker.isBulkResponses(result)) {
      const responses = result.responses,
        selections = result.selections,
        rest = _objectWithoutProperties(result, _excluded);
      return {
        ...(responses ? {
          responses: unwrapWithinArray(responses, unwrapper)
        } : null),
        ...(selections ? {
          selections: unwrapWithinArray(selections, unwrapper)
        } : null),
        ...rest
      };
    }
    return result;
  });
}