export { apiDelete, apiGet, apiGetArray, apiGetList, apiPatch, apiPatchDocument, apiPost, apiPostArray, apiPostBulk, apiPostCreate, apiPostCreateDocument, apiPostList, apiPut, apiPutList, } from './crud';
export type { BodyData, BulkResponses, GenericInclusion, GetListResponse, GetResponse, JSONSchema7, JSONSchema7Definition, Options, PatchResponse, PostListResponse, PostResponse, PutListResponse, PutResponse, RestService, TokenStorage, Unwrapper, WrappedGenericInclusion, } from './types';
export { createGenericAction, unwrap, wrapInclusions } from './utils';
