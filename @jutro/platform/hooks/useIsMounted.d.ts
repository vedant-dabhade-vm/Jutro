import React from 'react';
/**
 * Checks if the component is mounted.
 * Note: during the first render phase (function body), it is not mounted.
 * @returns {React.RefObject<boolean>} Is the component mounted?
 */
export declare const useIsMounted: () => React.RefObject<boolean>;
