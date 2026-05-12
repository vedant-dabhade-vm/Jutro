import type { UseFieldCommonProps } from '../../internal/FieldLayout/types';
import type { BaseDatePickerProps, DateChangeEvent, JutroDate } from '../types';
type DatePickerOwnProps = {
    /**
     * Initial value of input.
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroDate;
    /**
     * Value of input. Takes precedence over initialValue.
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If this prop is passed, the component works in controlled mode and its value will change only if this prop changes.
     */
    value?: JutroDate | Partial<JutroDate> | null;
    /**
     * On change callback. Gets event as first argument, parsed input value as a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<JutroDate | Partial<JutroDate> | null>;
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
     * Minimum allowed day value.
     */
    minDate?: JutroDate;
    /**
     * Maximum allowed day value.
     */
    maxDate?: JutroDate;
};
export type DatePickerProps = UseFieldCommonProps<DatePickerOwnProps & Omit<BaseDatePickerProps, keyof DatePickerOwnProps>>;
export {};
