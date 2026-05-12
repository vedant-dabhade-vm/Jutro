import type { ToShape } from '@jutro/prop-types';
/**
 * Checks if URL is safe
 *
 * @param {string|undefined} url
 * @returns {boolean}
 */
export declare function isSafeUrl(url?: string): boolean;
/**
 * Sanitizes url (removes unsafe things)
 */
export declare function sanitizeUrl(url?: string, allowNoLeadingSlash?: boolean): string | undefined;
/**
 * Sanitizes url of NavLink `to` prop
 */
export declare function sanitizeRouterTo(to?: string | ToShape): ToShape | undefined;
/**
 * Sanitizes props object
 */
export declare function sanitizeProps(props: Record<string, unknown>): Record<string, unknown>;
/**
 * Removes dangerous props
 */
export declare function removeDangerousProps<T extends Record<string, unknown>>(props: T): Omit<T, 'dangerouslySetInnerHTML'>;
