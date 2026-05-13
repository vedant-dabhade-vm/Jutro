import React from 'react';
type FormContext = {
    callbackMap?: any;
    data?: any;
    onDataChange?: any;
    onValidationChange?: (isFieldValid: boolean, fieldPath: string) => void;
    showErrors?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    displayOnly?: boolean;
} | undefined;
export declare const FormContext: React.Context<FormContext>;
export declare const useFormContext: () => FormContext;
export {};
