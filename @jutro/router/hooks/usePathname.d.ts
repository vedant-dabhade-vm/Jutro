export type DeriveMatch<T> = (pathname: string) => T;
export declare function usePathMatch<T>(deriveMatch: DeriveMatch<T>): T;
/**
 * Hook to get the current history.location.pathname.
 * We are trying to avoid useLocation because it changes the key even if the path is the same, causing unwanted renderings.
 * Most cases only care about path changes, so this hook focuses on it.
 */
export declare const usePathname: () => string;
