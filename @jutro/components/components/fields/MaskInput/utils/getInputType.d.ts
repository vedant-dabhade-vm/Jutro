import { type InputType, type Selection } from '../types';
type GetInputTypeOpts = {
    currentSelectionStart: number;
    selection: Selection;
    newValue: string;
    previousValue: string;
};
export declare const getInputType: ({ currentSelectionStart, selection, newValue, previousValue, }: GetInputTypeOpts) => InputType;
export {};
