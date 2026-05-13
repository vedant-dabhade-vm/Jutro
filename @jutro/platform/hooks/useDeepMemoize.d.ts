/**
 * Memoizes a value to preserve its identity across rerenders.
 * A new value will be returned only if it is not deep-equal to the previous one.
 *
 * DOM elements, functions etc. are still compared by identity (refer to lodash's isEqual).
 *
 * @param value The value to be memoized.
 * @returns The memoized value.
 */
export declare const useDeepMemoize: <T>(value: T) => T;
