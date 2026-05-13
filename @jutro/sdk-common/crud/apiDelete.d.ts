import type { Options, RestService } from '../types';
/**
 * Handler to execute "DELETE" request
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * @param {RestService} restService Extensible wrapper around 'fetch' for making REST calls
 * @param {string} deleteUrl API endpoint for delete request
 * @param {Options} opts Optional query parameters
 * @returns {Promise} Promise of the request
 */
export declare function apiDelete(restService: RestService, deleteUrl: string, opts?: Options, accessToken?: string | undefined): Promise<boolean>;
