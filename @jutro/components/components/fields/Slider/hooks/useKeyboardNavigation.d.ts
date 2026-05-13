import React from 'react';
type ValueParams = {
    value: number;
    step: number;
    min: number;
    max: number;
};
export type UseKeyboardNavigationParams = ValueParams & {
    onValueChange: (newValue: number) => void;
};
export declare const useKeyboardNavigation: (params: UseKeyboardNavigationParams) => React.KeyboardEventHandler;
export {};
