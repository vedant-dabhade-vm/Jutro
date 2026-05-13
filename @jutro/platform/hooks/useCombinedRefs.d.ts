/// <reference types="react" />
/**
 * Hook to make a single ref out of multiple others. Use it if you need both forwardRef and own component ref
 * to the same element
 * @param refs array of react refs to combine
 * @returns
 */
export declare const useCombinedRefs: <T extends HTMLElement>(...refs: (((instance: T | null) => void) | import("react").MutableRefObject<T | null> | null | undefined)[]) => import("react").MutableRefObject<T | null>;
