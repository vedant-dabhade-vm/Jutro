import { OidcUserInfo } from '@axa-fr/oidc-client';
import { Tokens } from '../types';
import { AuthError } from './AuthError';
export declare enum ACTIONS {
    TOKENS_ACQUIRED = 0,
    ERROR_OCURRED = 1,
    USER_INFO_SUCCESS = 2,
    USER_INFO_ERROR = 3,
    LOGIN_PENDING = 4,
    LOGOUT_PENDING = 5
}
type AuthState = {
    tokens: Tokens | null;
    oidcUser: OidcUserInfo | null;
    error: AuthError | undefined;
    isLoginPending: boolean;
    isLogoutPending: boolean;
};
export type AuthAction = {
    type: ACTIONS.TOKENS_ACQUIRED;
    payload: {
        tokens: Tokens | null;
    };
} | {
    type: ACTIONS.USER_INFO_SUCCESS;
    payload: {
        oidcUser: OidcUserInfo;
    };
} | {
    type: ACTIONS.USER_INFO_ERROR;
    payload: {
        error: AuthError;
    };
} | {
    type: ACTIONS.ERROR_OCURRED;
    payload: {
        error: AuthError;
    };
} | {
    type: ACTIONS.LOGIN_PENDING;
    payload: {
        state: boolean;
    };
} | {
    type: ACTIONS.LOGOUT_PENDING;
    payload: {
        state: boolean;
    };
};
export declare const authReducer: (state: AuthState, action: AuthAction) => AuthState;
export {};
