/**
 * Gets the previous value of a props object or state object passed as the parameter,
 * from: https://reactjs.org/docs/hooks-faq.html#how-to-get-the-previous-props-or-state
 *
 * @param value the current value to store for the next usage of the hook
 * @returns previous the previous value for the reference object passed as param.
 */
export declare const usePrevious: <T extends unknown>(value: T) => T | undefined;
