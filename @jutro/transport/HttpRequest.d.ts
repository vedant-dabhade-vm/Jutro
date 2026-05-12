import { BodyData, Handlers, Options, Params } from './common';
import { HttpTransport } from './HttpTransport';
/**
 * HttpRequest class
 */
export declare class HttpRequest {
    baseUrl: string;
    defaultOptions?: Options;
    transport: HttpTransport;
    handlers: Handlers;
    onEncode: (data: BodyData, options: Options) => BodyInit;
    constructor(baseUrl: string, defaultOptions?: Options, handlerOverrides?: Handlers);
    /**
     * "GET" request
     *
     * @param {string} url - base url
     * @param {Params} params - query params to add to base url
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    get: (url: string, params: Params, optionOverrides?: Options) => Promise<unknown>;
    /**
     * "POST" request
     *
     * @param {string} url - base url
     * @param {object} data - data to pass on to post; will be stringified
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    post: (url: string, data: BodyData, optionOverrides?: Options) => Promise<unknown>;
    /**
     * "PUT" request
     *
     * @param {string} url - base url
     * @param {BodyData} data - data to pass on to post; will be stringified
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    put: (url: string, data: BodyData, optionOverrides?: Options) => Promise<unknown>;
    /**
     * "PATCH" request
     *
     * @param {string} url - base url
     * @param {BodyData} data - data to pass on to post; will be stringified
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    patch: (url: string, data: BodyData, optionOverrides?: Options) => Promise<unknown>;
    /**
     * "DELETE" request
     *
     * @param {string} url - base url
     * @param {Record<string, any>} data - data to pass on to post; will be stringified
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    delete: (url: string, data: BodyData, optionOverrides?: Options) => Promise<unknown>;
    /**
     * generic 'method' request
     *
     * @param {string} url - base url
     * @param {string} method - method to use; eg 'GET', 'POST'
     * @param {BodyData} data - data to pass on to post; will be stringified
     * @param {Options} [optionOverrides] - optional option overrides for simple overrides without having to create a new instance
     * @returns {Promise} fetch promise of request
     */
    request: (url: string, method: string, data?: BodyData, optionOverrides?: Options) => Promise<unknown>;
}
