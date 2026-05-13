import React, { JSX } from 'react';
import type { InputHTMLAttributes } from 'react';
import type { SelectValue } from '../../types';
export type SelectSingleValueProps<TValue extends SelectValue> = Omit<InputHTMLAttributes<HTMLInputElement>, 'value'> & {
    value: TValue | null;
    ref?: React.ForwardedRef<HTMLInputElement>;
};
export declare const SelectSingleValue: <TValue extends SelectValue>(props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "value"> & {
    value: TValue | null;
    ref?: React.ForwardedRef<HTMLInputElement> | undefined;
} & {
    ref?: React.ForwardedRef<HTMLInputElement> | undefined;
}) => JSX.Element;
