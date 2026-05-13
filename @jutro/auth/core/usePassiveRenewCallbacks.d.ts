import { type Dispatch } from 'react';
import { AuthContextValue, OidcUserInfo, Tokens } from '../types';
import type { AuthClient } from '../clients/types';
import { AuthAction } from './authReducer';
export declare const usePassiveRenewCallbacks: ({ oidc, tokens, oidcUser, dispatch, }: {
    oidc: AuthClient;
    tokens: Tokens | null;
    oidcUser: AuthContextValue['userInfo'];
    dispatch: Dispatch<AuthAction>;
}) => {
    getAccessTokenAsync: () => Promise<string | null>;
    getIdTokenAsync: () => Promise<string | null>;
    getIsAuthenticatedAsync: () => Promise<boolean | null>;
    getUserInfoAsync: () => Promise<OidcUserInfo | null>;
};
