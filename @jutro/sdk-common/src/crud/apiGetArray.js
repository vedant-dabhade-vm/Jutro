import { getSearchFromOpts, typeChecker } from '../utils';
export function apiGetArray(restService, getUrl, opts, unwrapper) {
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
    if (unwrapper && typeChecker.isGetListResponse(result)) {
      const results = result.data.map(item => unwrapper(item, result.included));
      return results;
    }
    return result;
  });
}