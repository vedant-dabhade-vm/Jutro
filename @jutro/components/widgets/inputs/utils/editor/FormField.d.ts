import React from 'react';
type PathProps = {
    parentPath?: string;
    path?: string | null;
    onValueChange?: any;
    onValidationChange?: any;
    showErrors?: boolean | null;
    disabled?: boolean | null;
    readOnly?: boolean | null;
    value?: any;
};
export declare function useFormField<T extends PathProps>(Component: React.ComponentType<T>): React.ComponentType<T>;
export declare const formField: typeof useFormField;
export {};
