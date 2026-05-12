import type { RestService } from '../types';
/**
 * @deprecated
 */
export default class CustomApi {
    private readonly baseUrl;
    private readonly restService;
    constructor(restService: RestService, baseUrl?: string);
    private sanitiseEndpoint;
    /**
     * Call a custom GET endpoint, either in Insurance Suite or externally
     *
     * @param {string} endpoint The url for the GET request. e.g. https://test.com/api
     * Note: If calling Insurance Suite via the policyCenterSdk or claimCenterSdk this should be a relative URL (e.g. account/v1/producer-codes)
     * If calling external endpoints via the customSdk the full url is required (e.g. https://test.com/api)
     * @param {Record<string, unknown>} opts Optional query parameters. e.g. { vin: 'test vin' }
     * @returns {T} The full unchanged response body without any unwrapping etc.
     *
     * @example
     * "GET https://test.com/api?vin=test+vin"
     */
    getRequest<T>(endpoint: string, opts?: Record<string, unknown>): Promise<T>;
    /**
     * Call a custom POST endpoint, either in Insurance Suite or externally
     *
     * @param {string} endpoint The url for the GET request. e.g. https://test.com/api
     * Note: If calling Insurance Suite via the policyCenterSdk or claimCenterSdk this should be a relative URL (e.g. account/v1/producer-codes)
     * If calling external endpoints via the customSdk the full url is required (e.g. https://test.com/api)
     * @param {Record<string, unknown>} body Optional request body. e.g. { data: { attributes: { test: 'example' }}}. This will not be wrapped and will be passed to the endpoint unmodified
     * @param {Record<string, unknown>} opts Optional query parameters. e.g. { vin: 'test vin' }
     * @returns {T} The full unchanged response body without any unwrapping etc.
     *
     * @example
     * "POST https://test.com/api?vin=test+vin"
     */
    postRequest<T>(endpoint: string, body?: Record<string, unknown>, opts?: Record<string, unknown>): Promise<T>;
    /**
     * Call a custom PATCH endpoint, either in Insurance Suite or externally
     *
     * @param {string} endpoint The url for the GET request. e.g. https://test.com/api
     * Note: If calling Insurance Suite via the policyCenterSdk or claimCenterSdk this should be a relative URL (e.g. account/v1/producer-codes)
     * If calling external endpoints via the customSdk the full url is required (e.g. https://test.com/api)
     * @param {Record<string, unknown>} body Optional request body. e.g. { data: { attributes: { test: 'example' }}}. This will not be wrapped and will be passed to the endpoint unmodified
     * @param {Record<string, unknown>} opts Optional query parameters. e.g. { vin: 'test vin' }
     * @returns {T} The full unchanged response body without any unwrapping etc.
     *
     * @example
     * "PATCH https://test.com/api?vin=test+vin"
     */
    patchRequest<T>(endpoint: string, body: Record<string, unknown>, opts?: Record<string, unknown>): Promise<T>;
    /**
     * Call a custom DELETE endpoint, either in Insurance Suite or externally
     *
     * @param {string} endpoint The url for the GET request. e.g. https://test.com/api
     * Note: If calling Insurance Suite via the policyCenterSdk or claimCenterSdk this should be a relative URL (e.g. account/v1/producer-codes)
     * If calling external endpoints via the customSdk the full url is required (e.g. https://test.com/api)
     * @param {Record<string, unknown>} opts Optional query parameters. e.g. { vin: 'test vin' }
     * @returns {boolean} true if successful
     *
     * @example
     * "DELETE https://test.com/api?vin=test+vin"
     */
    deleteRequest(endpoint: string, opts?: Record<string, unknown>): Promise<boolean>;
}
