import type { FormatChars, Selection } from '../types';
type FormatValueOpts = {
    selection: Selection;
    newValue: string;
    previousValue: string;
    formatChars: FormatChars;
    mask: string;
    currentSelectionStart: number;
};
type FormatValueResult = {
    maskedValue?: string;
    unmaskedValue?: string;
    caretPosition?: number;
};
export declare const formatValue: ({ selection, newValue, previousValue, formatChars, mask, currentSelectionStart, }: FormatValueOpts) => FormatValueResult;
export {};
