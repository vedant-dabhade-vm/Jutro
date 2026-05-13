import React from 'react';
import { FieldOnChangeProp } from '../../internal/InputGeneric/types';
import { FormatChars, Selection } from '../types';
type UseMaskProps = {
    inputRef: React.RefObject<HTMLInputElement>;
    selection: {
        current: Selection;
    };
    setSelection: React.Dispatch<Selection>;
    formatChars: FormatChars;
    mask: string;
    initialValue?: string | null;
    value?: string | null;
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string, {
        unmasked: string;
    }>;
};
export declare const useMask: ({ inputRef, selection, setSelection, formatChars, mask, initialValue, value: valueProp, onChange: onChangeProp, }: UseMaskProps) => {
    value: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
};
export {};
