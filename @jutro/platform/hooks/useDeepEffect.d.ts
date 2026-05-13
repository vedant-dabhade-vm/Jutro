import { useEffect } from 'react';
/**
 * useEffect that deeply compares its dependencies.
 * DOM elements, functions etc. are still compared by identity (refer to lodash's isEqual).
 *
 * @param effect The effect function
 * @param dependencies An array of dependencies. They are deep-compared.
 */
export declare const useDeepEffect: typeof useEffect;
