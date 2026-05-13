import type { Options, RestService, Unwrapper } from '../types';
/**
 * Handler to execute "PATCH" request
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * @param {RestService} restService Extensible wrapper around 'fetch' for making REST calls
 * @param {string} patchUrl API endpoint for patch request
 * @param {Record} payload Request payload
 * @param {Options} opts Optional query parameters
 * @param {Unwrapper} unwrapper Optional custom response unwrapper
 * @returns {Promise} Promise of the request
 */
export declare function apiPatch<T>(restService: RestService, patchUrl: string, payload: Record<string, unknown>, opts?: Options, unwrapper?: Unwrapper, accessToken?: string | undefined): Promise<T>;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * Handler to execute "PATCH" request for document upload
 * @param {RestService} restService Extensible wrapper around 'fetch' for making REST calls
 * @param {string} patchUrl API endpoint for patch request
 * @param {FormData} payload Request payload
 * @param {Options} opts Optional query parameters
 * @param {Unwrapper} unwrapper Optional custom response unwrapper
 * @returns {Promise} Promise of the request
 */
export declare function apiPatchDocument<T>(restService: RestService, patchUrl: string, payload: FormData, opts?: Options, unwrapper?: Unwrapper, accessToken?: string | undefined): Promise<T>;
