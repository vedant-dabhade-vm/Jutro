import type { FormatChars } from '../types';
type GetUnmaskedValueOpts = {
    value: string;
    start?: number;
    end?: number;
    mask: string;
    formatChars: FormatChars;
};
export declare const getUnmaskedValue: ({ value, start, end, mask, formatChars, }: GetUnmaskedValueOpts) => string;
export {};
