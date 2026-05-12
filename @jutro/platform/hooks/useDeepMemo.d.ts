import { useMemo } from 'react';
/**
 * useMemo that deeply compares its dependencies.
 * DOM elements, functions etc. are still compared by identity (refer to lodash's isEqual).
 *
 * @param factory A factory function, exactly as in useMemo
 * @param dependencies An array of dependencies. They are deep-compared.
 * @returns The value returned by the factory function.
 */
export declare const useDeepMemo: typeof useMemo;
