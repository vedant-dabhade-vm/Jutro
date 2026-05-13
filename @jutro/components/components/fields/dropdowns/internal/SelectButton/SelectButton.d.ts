import React, { JSX } from 'react';
import { SelectValue } from '../../types';
import { SelectButtonProps } from './types';
export declare const SelectButton: <TValue extends SelectValue>(props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "label" | "onFocus" | "onBlur" | "placeholder" | "open" | "fieldMessagesProps" | "properId" | "properDisabled"> & Pick<import("../../../internal/FieldLayout/types").FieldCommonProps, "fieldMessagesProps"> & Pick<import("../..").SelectProps<TValue>, "onFocus" | "onBlur" | "placeholder"> & {
    value: TValue | null;
    properId: string;
    open: boolean;
    properDisabled?: boolean | undefined;
    label: {
        accessibleLabel: string;
        internalLabel: string;
    };
} & {
    ref?: React.ForwardedRef<HTMLInputElement> | undefined;
}) => JSX.Element;
