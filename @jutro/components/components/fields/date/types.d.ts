import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
export type JutroDate = {
    year: number;
    month: number;
    day: number;
};
export type JutroMonth = Pick<JutroDate, 'year' | 'month'>;
export type JutroYear = Pick<JutroDate, 'year'>;
export type JutroDateRange = {
    start?: JutroDate;
    end?: JutroDate;
};
export type DateValue = Nullable<Partial<JutroDate>>;
export type DateRangeValue = Nullable<{
    start?: DateValue;
    end?: DateValue;
}>;
export type Variant = 'date' | 'month' | 'year';
export declare const VARIANT_PARTS: Record<Variant, Array<keyof JutroDate>>;
export type DateChangeEventOptions = {
    errorCode?: 'INVALID_DATE' | 'MIN_EXCEEDED' | 'MAX_EXCEEDED';
};
export type DateChangeEvent<TValue, TOptions = DateChangeEventOptions> = (event: {
    target: {
        id?: string;
        value?: TValue;
    };
}, value?: TValue, options?: TOptions) => void;
type NativeHTMLProps = {
    'data-testid'?: string;
};
export type BaseDatePickerProps = {
    className?: string;
    placeholder?: IntlMessageShape;
    initialValue?: NonNullable<DateValue>;
    value?: DateValue;
    onChange?: DateChangeEvent<DateValue>;
    onFocus?: React.FocusEventHandler<HTMLInputElement>;
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
} & NativeHTMLProps;
export {};
