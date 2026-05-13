import { AxiosInterceptorManager, AxiosRequestConfig, AxiosResponse } from 'axios';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare enum AuthType {
    Anonymous = 0,
    Basic = 1,
    JWT = 2,
    Unauthenticated = 3
}
/**
 * @deprecated
 */
export type AxiosServiceAuth = {
    /**
     * set to Anonymous, Basic, JWT or Unauthenticated
     */
    authType: AuthType;
    /**
     * Required if authType is set to Basic
     */
    basicUsername?: string;
    /**
     * Required if authType is set to Basic
     */
    basicPassword?: string;
    /**
     * Required if authType is set to JWT. This should return a token. The token will be prepended with 'Bearer ' and sent as an Authorization header in every request
     */
    getAccessToken?: () => Promise<string | undefined> | string | undefined;
};
/**
 * @deprecated`
 */
export type AxiosInterceptors = {
    request: AxiosInterceptorManager<AxiosRequestConfig>;
    response: AxiosInterceptorManager<AxiosResponse>;
};
