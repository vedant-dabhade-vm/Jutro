import { AxiosRequestConfig } from 'axios';
/**
 * Elegantly merges the headers, and overwrites everything else
 * @param {(AxiosRequestConfig | undefined)[]} configs - Username value
 * @returns {AxiosRequestConfig} - The authorization header with basic authentication
 */
export declare function fastConfigMerge(...configs: (AxiosRequestConfig | undefined)[]): AxiosRequestConfig;
/**
 * Returns authorization header for basic authentication
 * @param {string} username - Username value
 * @param {string} password - Password value
 * @returns { headers: { Authorization: string } } - The authorization header with basic authentication
 */
export declare const generateBasicAuthenticationConfig: (username: string, password: string) => {
    headers: {
        Authorization: string;
    };
};
/**
 * Returns GW-JUTRO-SDK header with version
 * @param {string} sdkVersion - Jutro SDK Version
 * @returns { headers: { GW-JUTRO-SDK: string } } - The GW-JUTRO-SDK header with version number
 */
export declare const generateSdkVersionHeaderConfig: (sdkVersion: string) => {
    headers: {
        'gw-jutro-sdk-version': string;
    };
};
export declare const handleAxiosError: (error: unknown) => unknown;
export declare const doApplyInterceptor: (interceptorUrls: (string | undefined)[], url: string | undefined) => boolean;
