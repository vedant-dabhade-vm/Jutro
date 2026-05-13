import { AuthErrorCodes } from '../core/AuthErrorCodes';
import { OidcUserInfo, Tokens } from '../types';
export type AuthClient = {
    getTokens: () => Tokens | null;
    getOrRenewAccessToken: () => Promise<string | null>;
    getUserInfo: () => Promise<OidcUserInfo>;
    login: (callbackPath: string, extraParams?: Record<string, string>) => Promise<unknown>;
    logout: (fromPath: string, extraParams?: Record<string, string>) => Promise<unknown>;
    loginRedirect: () => Promise<{
        callbackPath?: string;
        state?: Record<string, unknown>;
    }>;
    renewTokens: (extraParams?: Record<string, string>) => Promise<void>;
    getRoutesConfiguration: () => {
        redirectUri?: string;
        silentLoginUri?: string;
        silentRedirectUri?: string;
    };
    restoreSession: () => Promise<void>;
    registerStateListeners: (params: {
        onTokenChanged: (tokens: Tokens | null) => void;
        onError: (errorCode?: keyof typeof AuthErrorCodes, error?: unknown) => void;
    }) => void;
    removeStateListeners: () => void;
    silentLogin?: (extraParams?: Record<string, string>, scope?: string) => Promise<void>;
    silentLoginRedirect?: () => Promise<void>;
    start?: () => Promise<void>;
    cleanup?: () => Promise<void>;
    updateTokensWithPopup?: (extraParams?: Record<string, string>) => Promise<void>;
    isSessionActive?: () => Promise<boolean>;
    __client?: unknown;
    __simulateTokensRefreshError?: () => void;
};
