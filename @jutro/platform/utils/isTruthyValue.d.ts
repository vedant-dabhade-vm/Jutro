/**
 * Typesafe callback function that is infering the type of provided value and returns boolean based if value is truthy/falsy.
 * It can be used for example in array filter method like [].filter(isTruthyValue) to filter out falsy values together with infering value type when used in Typescript.
 *
 * @param {any} value - Any value.
 * @returns {boolean} - True if the object is truthy, false otherwise
 */
export declare function isTruthyValue<T>(value: T | undefined | null): value is T;
