/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare enum AuthType {
    Anonymous = 0,
    Basic = 1,
    JWT = 2,
    Unauthenticated = 3
}
type AuthParamBasic = {
    authType: AuthType.Basic;
    basicUsername: string;
    basicPassword: string;
};
type AuthParamJWT = {
    authType: AuthType.JWT;
    getAccessToken: () => Promise<string | undefined> | string | undefined;
};
type AuthParamAnonymous = {
    authType: AuthType.Anonymous;
};
type AuthParamUnauthenticated = {
    authType: AuthType.Unauthenticated;
};
type AuthParam = AuthParamBasic | AuthParamJWT | AuthParamAnonymous | AuthParamUnauthenticated;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type InitSdkParamObject = {
    auth: AuthParam;
    backendUrl: string;
    enableStickySession?: boolean;
};
export type InitSdkParamObjectJutro = {
    auth?: AuthParam;
    backendUrl?: string;
    enableStickySession?: boolean;
};
export {};
