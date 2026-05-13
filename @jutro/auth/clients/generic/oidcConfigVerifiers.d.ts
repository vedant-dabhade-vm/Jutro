import type { AuthorityConfiguration } from './types';
export declare const checkAuthorityConfiguration: (configuration: Partial<AuthorityConfiguration>) => void;
export declare const checkManualAuthorityConfiguration: (configuration: Partial<AuthorityConfiguration>) => void;
export declare const checkWellKnownAuthorityConfiguration: (authority: string | undefined) => Promise<void>;
export declare const checkSilentLoginConfiguration: () => void;
