import React from 'react';
import type { DateValue, Variant } from '../../types';
type DateMaskBaseProps = {
    variant: Variant;
    forceFocus?: boolean;
    showMask?: boolean;
    formattedValue?: string;
    value: DateValue;
    onChange: (value: DateValue) => void;
};
type TextInputNativeProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof DateMaskBaseProps>;
export type DateMaskProps = TextInputNativeProps & DateMaskBaseProps;
export {};
