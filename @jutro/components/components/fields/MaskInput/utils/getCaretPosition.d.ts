import type { FormatChars } from '../types';
type GetCaretPositionOpts = {
    startPosition: number;
    maskedValue: string;
    addedValue: string;
    mask: string;
    formatChars: FormatChars;
};
export declare const getCaretPosition: ({ startPosition, maskedValue, mask, formatChars, addedValue, }: GetCaretPositionOpts) => number;
export {};
