import React from 'react';
import type { TextInputProps } from '../../../TextInput/types';
type DateInputPartOwnProps = {
    maxLength: number;
    onChange: (value?: number) => void;
    value?: number;
};
export type DateInputPartProps = DateInputPartOwnProps & Omit<TextInputProps, keyof DateInputPartOwnProps>;
export declare const DateInputPart: React.ForwardRefExoticComponent<DateInputPartOwnProps & Omit<TextInputProps, keyof DateInputPartOwnProps> & React.RefAttributes<HTMLInputElement>>;
export {};
