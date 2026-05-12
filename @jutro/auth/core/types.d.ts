import { AuthClient } from '../clients/types';
export type AuthContextInternalValue = {
    oidc: AuthClient;
    setIsLoginPending: (isPending: boolean) => void;
    setError: (error: Error) => void;
    pathname?: string;
    onLocationChange?: (path: string, state?: Record<string, unknown>) => void;
};
