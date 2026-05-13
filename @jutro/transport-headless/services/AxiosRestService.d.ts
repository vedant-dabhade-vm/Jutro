import { AxiosInstance } from 'axios';
import type { GetListResponse, GetResponse, Options, PatchResponse, PostListResponse, PostResponse, PutListResponse, PutResponse, RestService } from '@jutro/sdk-common';
import type { AxiosInterceptors, AxiosServiceAuth } from '../types';
import AnonymousTokenStorage from './AnonymousTokenStorage';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare class AxiosRestService implements RestService {
    _restService: AxiosInstance;
    anonymousTokenStorage: AnonymousTokenStorage;
    axiosInterceptors: AxiosInterceptors;
    /**
     * Creates a new instance of the AxiosRestService
     * @param {AxiosServiceAuth} auth - Configuration for auth
     * @param {(string | undefined)[]} interceptorUrls - Array of base urls to apply default interceptors to. This should typically include Policy Center and Claim Center urls
     * @param {boolean} enableStickySession - Enable Sticky Session
     */
    constructor(auth: AxiosServiceAuth, interceptorUrls: (string | undefined)[], enableStickySession?: boolean);
    get: (url: string, optionOverrides?: Options | undefined) => Promise<GetResponse | GetListResponse>;
    post: (url: string, payload: Record<string, unknown> | BodyInit, optionOverrides?: Options | undefined) => Promise<PostResponse | PostListResponse | boolean>;
    put: (url: string, payload: Record<string, unknown> | BodyInit, optionOverrides?: Options | undefined) => Promise<PutResponse | PutListResponse | boolean>;
    patch: (url: string, payload: Record<string, unknown> | BodyInit, optionOverrides?: Options | undefined) => Promise<PatchResponse>;
    delete: (url: string, optionOverrides?: Options | undefined) => Promise<boolean>;
}
