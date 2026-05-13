export type LogDeprecationMessageArgTypes = {
    deprecated: string;
    alternative?: string;
    extraMessage?: string;
    dropTargetVersion?: string;
};
export type WithNoDeprecationWarning<T> = T & {
    noDeprecationWarnings?: string[];
};
/**
 * Helper to mark a component or method as deprecated.
 *
 * @param {string} deprecated Component's or method's name to deprecate
 * @param {string} [alternative] Component's or method's name to be use instead
 * @param {string} [extraMessage] Optional extra message to describe the deprecation
 * @param {string} [dropTargetVersion] Optional version when deprecated functionality will be removed
 */
export declare const logDeprecationMessage: (deprecated: string, alternative?: string, extraMessage?: string, dropTargetVersion?: string) => void;
