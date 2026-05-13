import React from 'react';
type SelectReadOnlyProps = {
    id: string;
    label: string;
    value?: string;
    inputState?: 'error';
};
export declare const SelectReadOnly: React.ForwardRefExoticComponent<SelectReadOnlyProps & React.RefAttributes<HTMLInputElement | null>>;
export {};
