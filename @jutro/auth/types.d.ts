/// <reference types="react" />
import type { SetNonNullable } from 'type-fest';
import { AuthError } from './core/AuthError';
type DeepNullable<T> = {
    [K in keyof T]: DeepNullable<T[K]> | null;
};
type NullableAuthData = DeepNullable<Tokens> & {
    userInfo: OidcUserInfo | null;
};
export type AuthErrorCode = 'ACCESS_DENIED' | 'MISSING_AUTH';
export type AuthErrorProps = {
    error?: Error;
    errorCode?: AuthErrorCode;
};
export type Tokens = {
    accessToken: string;
    idToken: string;
};
export type AuthLogin = (callbackPath?: string, extraParams?: Record<string, string>) => Promise<unknown>;
export type AuthLogout = (fromPath?: string, extraParams?: Record<string, string>) => Promise<unknown>;
export type AuthRenewTokens = (extraParams?: Record<string, string>) => Promise<void>;
export type AuthData = SetNonNullable<NullableAuthData>;
export type PassiveRenewAuthCallbacks = {
    getAccessToken: () => Promise<string | null>;
    getIdToken: () => Promise<string | null>;
    getUserInfo: () => Promise<OidcUserInfo | null>;
    getIsAuthenticated: () => Promise<boolean | null>;
};
export type AuthContextData = {
    isAuthenticated: boolean | null;
    isPending: boolean;
    error?: AuthError;
    login: AuthLogin;
    logout: AuthLogout;
    renewTokens?: AuthRenewTokens;
};
export type AuthContextValue = NullableAuthData & Partial<PassiveRenewAuthCallbacks> & AuthContextData;
export type OidcUserInfo = {
    sub: string;
    name?: string;
    given_name?: string;
    family_name?: string;
    middle_name?: string;
    nickname?: string;
    preferred_username?: string;
    profile?: string;
    picture?: string;
    website?: string;
    email?: string;
    email_verified?: boolean;
    gender?: string;
    birthdate?: string;
    zoneinfo?: string;
    locale?: string;
    phone_number?: string;
    phone_number_verified?: boolean;
    address?: {
        formatted?: string;
        street_address?: string;
        locality?: string;
        region?: string;
        postal_code?: string;
        country?: string;
    };
    updated_at?: number;
    groups?: string[];
};
export type AuthProviderProps = {
    children?: React.ReactNode;
    location?: {
        pathname: string;
    };
    onLocationChange?: (location: string | Record<string, unknown>, state?: Record<string, unknown>) => void;
};
export type AuthProviderStaticProps = NullableAuthData & Partial<PassiveRenewAuthCallbacks> & Partial<AuthContextData> & {
    children?: React.ReactNode;
};
export {};
