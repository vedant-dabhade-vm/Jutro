import { getSearchFromOpts, typeChecker } from '../utils';
export function apiGet(restService, getUrl, opts, unwrapper) {
  let accessToken = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : undefined;
  const search = getSearchFromOpts(opts);
  const url = "".concat(getUrl).concat(search);
  const headers = {
    ...(accessToken ? {
      Authorization: "Bearer ".concat(accessToken)
    } : null)
  };
  return restService.get(url, {
    headers
  }).then(result => {
    if (unwrapper && typeChecker.isGetResponse(result)) {
      return unwrapper(result.data, result.included, undefined);
    }
    return result;
  });
}