import { CustomApi } from './api';
import type { RestService, TokenStorage } from './types';
export { CustomApi } from './api';
export { apiDelete, apiGet, apiGetArray, apiGetList, apiPatch, apiPatchDocument, apiPost, apiPostArray, apiPostBulk, apiPostCreate, apiPostCreateDocument, apiPostList, } from './crud';
export type { BulkResponses, GenericInclusion, GetListResponse, GetResponse, JSONSchema7, JSONSchema7Definition, Options, PatchResponse, PostListResponse, PostResponse, PutListResponse, PutResponse, RestService, TokenStorage, Unwrapper, WrappedGenericInclusion, } from './types';
export { createGenericAction, unwrap, wrapInclusions } from './utils';
/**
 * @deprecated
 */
export type CustomSdk = {
    customSdk: CustomApi;
};
/**
 * @deprecated
 */
export declare const initCustomSdk: (restService: RestService) => CustomSdk;
/**
 * @deprecated
 */
type SdkClass = new (restService: RestService, baseUrl: string, anonymousTokenStorage?: TokenStorage | undefined) => unknown;
/**
 * @deprecated
 */
export type ExternalPcSdks = {
    [key: string]: SdkClass;
};
