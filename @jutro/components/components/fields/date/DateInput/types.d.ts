import { FieldsetHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../../internal/FieldLayout/types';
import type { BaseDatePickerProps, DateChangeEvent, JutroDate, JutroMonth, JutroYear } from '../types';
type DateInputOwnBaseProps = {
    /**
     * The readonly date format: 'vshort', 'short', 'long', 'abbreviated', 'full'.
     * @default 'short'
     */
    displayFormat?: 'vshort' | 'short' | 'long' | 'abbreviated' | 'full';
    /**
     * Hide Today button in calendar.
     * @default false
     */
    hideTodayButton?: boolean;
    /**
     * Determine autofocus switch between fields.
     * If true focus will be moved to next field after user type exact amount of characters as max length attribute.
     * @default false
     */
    autoFocus?: boolean;
};
type DateInputVariantDateProps = {
    /**
     * Variant of the input: 'date', 'month', 'year.
     * @default 'date'
     */
    variant?: 'date';
    /**
     * Initial value of input.
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroDate;
    /**
     * Value of input. Takes precedence over initialValue.
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: Partial<JutroDate> | null;
    /**
     * On change callback. Gets event as first argument, parsed input value as
     * a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<Partial<JutroDate> | null>;
    /**
     * Minimum allowed day value.
     */
    minDate?: JutroDate;
    /**
     * Maximum allowed day value.
     */
    maxDate?: JutroDate;
};
type DateInputVariantMonthProps = {
    /**
     * Variant of the input: 'date', 'month', 'year.
     * @default 'date'
     */
    variant: 'month';
    /**
     * Initial value of input.
     * Value must be in object format with month and year property where month is indexed from 1.
     */
    initialValue?: JutroMonth;
    /**
     * Value of input. Takes precedence over initialValue.
     * Value must be in object format with month and year property where month is indexed from 1.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: Partial<JutroMonth> | null;
    /**
     * On change callback. Gets event as first argument, parsed input value as
     * a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<Partial<JutroMonth> | null>;
    /**
     * Minimum allowed month value.
     */
    minMonth?: JutroMonth;
    /**
     * Maximum allowed month value.
     */
    maxMonth?: JutroMonth;
};
type DateInputVariantYearProps = {
    /**
     * Variant of the input: 'date', 'month', 'year.
     * @default 'date'
     */
    variant: 'year';
    /**
     * Initial value of input.
     * Value must be in object format with year property.
     */
    initialValue?: JutroYear;
    /**
     * Value of input. Takes precedence over initialValue.
     * Value must be in object format with year property.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: Partial<JutroYear> | null;
    /**
     * On change callback. Gets event as first argument, parsed input value as
     * a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<Partial<JutroYear> | null>;
    /**
     * Minimum allowed year value.
     */
    minYear?: JutroYear;
    /**
     * Maximum allowed year value.
     */
    maxYear?: JutroYear;
};
type DateInputOwnProps = DateInputOwnBaseProps & (DateInputVariantDateProps | DateInputVariantMonthProps | DateInputVariantYearProps);
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof BaseDatePickerProps;
type DateInputNativeProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, OverriddenProps>;
export type DateInputProps = UseFieldCommonProps<DateInputOwnProps & DateInputNativeProps & Omit<BaseDatePickerProps, keyof DateInputOwnProps | 'placeholder'>>;
export {};
