import type { FormatChars, InputType, Selection } from '../types';
type HandleInputTypeOpts = {
    inputType: InputType;
    newValue: string;
    previousValue: string;
    currentSelectionStart: number;
    selection: Selection;
    mask: string;
    formatChars: FormatChars;
};
type HandleInputTypeResult = {
    addedValue: string;
    changeStart: number;
    changeEnd: number;
};
export declare const handleInputType: ({ inputType, newValue, previousValue, currentSelectionStart, selection, mask, formatChars, }: HandleInputTypeOpts) => HandleInputTypeResult;
export {};
