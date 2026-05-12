import type { UseFieldCommonProps } from '../../internal/FieldLayout/types';
import type { BaseDatePickerProps, DateChangeEvent, JutroYear } from '../types';
type YearPickerOwnProps = {
    /**
     * Initial value of input.
     * Value must be in object format with year property.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroYear;
    /**
     * Value of input. Takes precedence over initialValue.
     * Value must be in object format year property.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: Partial<JutroYear> | null;
    /**
     * On change callback. Gets event as first argument, parsed input value as
     * a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<Partial<JutroYear> | null>;
    /**
     * Hide current year button in calendar.
     * @default false
     */
    hideCurrentYearButton?: boolean;
    /**
     * Minimum allowed year value.
     */
    minYear?: JutroYear;
    /**
     * Maximum allowed year value.
     */
    maxYear?: JutroYear;
};
export type YearPickerProps = UseFieldCommonProps<YearPickerOwnProps & Omit<BaseDatePickerProps, keyof YearPickerOwnProps>>;
export {};
