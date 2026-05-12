import { CHARSET_UTF_8, CONTENT_TYPE, getSearchFromOpts, JSON_CONTENT_TYPE, typeChecker } from '../utils';
export function apiPostCreate(restService, postUrl, payload, opts, unwrapper) {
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
    if (unwrapper && typeChecker.isPostResponse(result)) {
      return unwrapper(result.data);
    }
    return result;
  });
}
export function apiPostCreateDocument(restService, postUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = getSearchFromOpts(opts);
  const url = "".concat(postUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.post(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && typeChecker.isPostResponse(result)) {
      return unwrapper(result.data);
    }
    return result;
  });
}