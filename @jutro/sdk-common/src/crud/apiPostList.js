import { CHARSET_UTF_8, CONTENT_TYPE, getSearchFromOpts, JSON_CONTENT_TYPE, typeChecker } from '../utils';
export function apiPostList(restService, postUrl, payload, opts, unwrapper) {
  let accessToken = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : undefined;
  const search = getSearchFromOpts(opts);
  const _ref = opts || {},
    pageOffset = _ref.pageOffset;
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
    if (unwrapper && typeChecker.isPostListResponse(result)) {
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