/**
 * Keep AuthTokenStorage in sync
 */
export declare const useAuthStorage: (tokens: {
    accessToken: string | null;
    idToken: string | null;
} | null) => void;
