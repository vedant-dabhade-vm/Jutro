import React from 'react';
type UseAutoFocusSignature = (refs: Array<React.RefObject<HTMLInputElement>>) => {
    moveFocusNext: (event: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
    moveFocusBack: (event: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
    arrowNavigation: (event: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
};
/**
 * Expose function to switch focus beetween fields passed as a ref's array.
 */
export declare const useAutoFocus: UseAutoFocusSignature;
export {};
