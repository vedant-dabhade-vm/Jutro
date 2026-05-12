type ValidationChangeFunction = (isFieldValid: boolean, fieldPath: string) => void;
export declare const useFormValidation: () => [boolean, ValidationChangeFunction];
export {};
