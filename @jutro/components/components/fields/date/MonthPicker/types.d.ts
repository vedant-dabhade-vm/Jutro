import type { UseFieldCommonProps } from '../../internal/FieldLayout/types';
import type { BaseDatePickerProps, DateChangeEvent, JutroMonth } from '../types';
type MonthPickerOwnProps = {
    /**
     * Initial value of input.
     * Value must be in object format with month and year property where month is indexed from 1.
     * If value prop is specified along with this prop, this prop's value is discarded.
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
     * The readonly date format: 'vshort', 'short', 'long'.
     * @default 'short'
     */
    displayFormat?: 'vshort' | 'short' | 'long';
    /**
     * Hide current month button in calendar.
     * @default false
     */
    hideCurrentMonthButton?: boolean;
    /**
     * Minimum allowed month value.
     */
    minMonth?: JutroMonth;
    /**
     * Maximum allowed month value.
     */
    maxMonth?: JutroMonth;
};
export type MonthPickerProps = UseFieldCommonProps<MonthPickerOwnProps & Omit<BaseDatePickerProps, keyof MonthPickerOwnProps>>;
export {};
