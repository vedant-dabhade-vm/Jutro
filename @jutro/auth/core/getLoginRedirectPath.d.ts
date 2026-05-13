type GetLoginRedirectPathArgs = {
    callbackPath: string | undefined;
    baseUri: string;
    logoutPath: string;
};
export declare const getLoginRedirectPath: ({ callbackPath, baseUri, logoutPath, }: GetLoginRedirectPathArgs) => string;
export {};
