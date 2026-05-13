import { CHARSET_UTF_8, CONTENT_TYPE, getSearchFromOpts, JSON_CONTENT_TYPE, typeChecker } from '../utils';
export function apiPatch(restService, patchUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = getSearchFromOpts(opts);
  const url = "".concat(patchUrl).concat(search);
  const headers = {
    [CONTENT_TYPE]: "".concat(JSON_CONTENT_TYPE, "; ").concat(CHARSET_UTF_8),
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.patch(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && typeChecker.isPatchResponse(result)) {
      return unwrapper(result.data, undefined, undefined);
    }
    return result;
  });
}
export function apiPatchDocument(restService, patchUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = getSearchFromOpts(opts);
  const url = "".concat(patchUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.patch(url, payload, {
    headers
  }).then(result => {
    if (unwrapper && typeChecker.isPatchResponse(result)) {
      return unwrapper(result.data, undefined, undefined);
    }
    return result;
  });
}