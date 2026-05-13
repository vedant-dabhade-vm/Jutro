import React from 'react';
import type { DateValue, Variant } from '../../types';
type DateInputGroupBaseProps = {
    variant: Variant;
    label: string;
    secondaryLabel?: string;
    messageId?: string;
    invalid?: boolean;
    value: DateValue;
    readOnlyValue?: string;
    onChange: (value: DateValue) => void;
    onFocusSingle?: React.FocusEventHandler<HTMLInputElement>;
    onBlurSingle?: React.FocusEventHandler<HTMLInputElement>;
};
type TextInputNativeProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof DateInputGroupBaseProps>;
export type RefsArray = Array<React.RefObject<HTMLInputElement>>;
export type DateInputGroupProps = TextInputNativeProps & DateInputGroupBaseProps;
export {};
