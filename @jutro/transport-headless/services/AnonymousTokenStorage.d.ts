import { TokenStorage } from '@jutro/sdk-common';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export default class AnonymousTokenStorage implements TokenStorage {
    tokenStorage: Record<string, string>;
    setAccessToken: (token: string) => void;
    getAccessToken: () => string;
    clear: () => void;
    getAccessTokenExpiry: () => string;
}
