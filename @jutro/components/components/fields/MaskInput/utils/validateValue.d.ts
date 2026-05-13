import type { FormatChars } from '../types';
type ValidateValueOpts = {
    value: string;
    start?: number;
    mask: string;
    formatChars: FormatChars;
};
type ValidateValueResult = {
    validValue: string;
    isValid: boolean;
};
/**
 * Checks if given value is valid and returns value without mask to the first invalid char .
 */
export declare const validateValue: ({ value, mask, formatChars, start, }: ValidateValueOpts) => ValidateValueResult;
export {};
