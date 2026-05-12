import type { AuthClient } from '../clients/types';
import type { AuthContextValue, Tokens } from '../types';
export declare const getTokens: (oidc: AuthClient) => Tokens | null;
export declare const getIsAuthenticated: (oidc: AuthClient, oidcUser: AuthContextValue['userInfo']) => boolean;
export declare const getIsPending: (oidc: AuthClient, oidcUser: AuthContextValue['userInfo'], isLoginPending: boolean, isLogoutPending: boolean) => boolean;
