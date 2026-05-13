import type { Options, RestService, Unwrapper } from '../types';
/**
 * Handler to execute "POST" request for updating an existing single record
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * @param {RestService} restService Extensible wrapper around 'fetch' for making REST calls
 * @param {string} postUrl API endpoint for post request
 * @param {Record} payload Request payload
 * @param {Options} opts Optional query parameters
 * @param {Unwrapper} unwrapper Optional custom response unwrapper
 * @returns {Promise} Promise of the request
 */
export declare function apiPost<T>(restService: RestService, postUrl: string, payload: Record<string, unknown> | undefined, opts?: Options, unwrapper?: Unwrapper, accessToken?: string | undefined): Promise<T>;
