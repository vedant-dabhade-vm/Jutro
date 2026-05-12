import type { FormatChars, InputType } from '../types';
type GetMaskedValue = {
    value: string;
    mask: string;
    formatChars: FormatChars;
    inputType?: InputType;
};
export declare const getMaskedValue: ({ value, mask, formatChars, inputType, }: GetMaskedValue) => string;
export {};
