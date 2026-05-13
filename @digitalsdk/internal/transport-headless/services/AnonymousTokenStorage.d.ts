import { TokenStorage } from '../../common';
export default class AnonymousTokenStorage implements TokenStorage {
    tokenStorage: Record<string, string>;
    setAccessToken: (token: string) => void;
    getAccessToken: () => string;
    clear: () => void;
    getAccessTokenExpiry: () => string;
}
