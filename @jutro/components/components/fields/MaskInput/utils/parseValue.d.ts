import type { FormatChars } from '../types';
type ParseValueOpts = {
    inputType: string;
    changeStart: number;
    changeEnd: number;
    addedValue: string;
    previousValue: string;
    mask: string;
    formatChars: FormatChars;
};
export declare const parseValue: ({ inputType, changeStart, changeEnd, addedValue, previousValue, mask, formatChars, }: ParseValueOpts) => string;
export {};
