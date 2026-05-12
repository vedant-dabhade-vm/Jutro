import { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
import type { StateMessages } from '../../internal/FieldMessage/types';
import type { GenericDatePickerOwnProps, GenericDatePickerProps } from '../internal/GenericDatePicker/types';
import type { DateChangeEvent, DateChangeEventOptions, DateRangeValue, JutroDate } from '../types';
type DateRangeChangeEventOptions = {
    start?: DateChangeEventOptions;
    end?: DateChangeEventOptions;
};
type DateRangePickerOwnProps = {
    /**
     * Initial value of input.
     * Must be in object format: start - initialValue for start date picker, end - initialValue for end date picker
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: NonNullable<DateRangeValue>;
    /**
     * Value of input. Takes precedence over initialValue.
     * Must be in object format: start - value for start date picker, end - value for end date picker
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: DateRangeValue;
    /**
     * On change callback. Gets event as first argument, parsed input value as a second argument and validation messages as third one.
     */
    onChange?: DateChangeEvent<DateRangeValue, DateRangeChangeEventOptions>;
    /**
     * Placeholder to display on an empty component
     * Must be in object format: start - initialValue for start date picker, end - initialValue for end date picker
     * Value must be in object format with day, month and year property where month is indexed from 1.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    placeholder?: {
        start?: IntlMessageShape;
        end?: IntlMessageShape;
    };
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
    /**
     * Label associated with input field, also passed as a default value to 'aria-label'.
     * Must be in object format: start - label for start date picker, end - label for end date picker.
     */
    label: {
        start: IntlMessageShape;
        end: IntlMessageShape;
    };
    /**
     * If true, the label is not visible. Default to false.
     * Must be in object format: start - hideLabel for start date picker, end - hideLabel for end date picker
     * @default {start: false, end: false}
     */
    hideLabel?: {
        start?: boolean;
        end?: boolean;
    };
    /**
     * Secondary label text to display.
     * Must be in object format: start - secondaryLabel for start date picker, end - secondaryLabel for end date picker
     */
    secondaryLabel?: {
        start?: IntlMessageShape;
        end?: IntlMessageShape;
    };
    /**
     * Object with input state and messages that should be shown for current state.
     * Must be in object format: start - stateMessages for start date picker, end - stateMessages for end date picker
     */
    stateMessages?: {
        start?: StateMessages;
        end?: StateMessages;
    };
    /**
     * Text to be displayed in the tooltip or tooltip object that includes: text - to show tooltip content, trigger - to set tooltip trigger
     * Must be in object format: start - tooltip for start date picker, end - tooltip for end date picker
     */
    tooltip?: {
        start?: FieldsTooltipShape;
        end?: FieldsTooltipShape;
    };
};
export type DateRangePickerProps = DateRangePickerOwnProps & Omit<GenericDatePickerProps, keyof DateRangePickerOwnProps | keyof GenericDatePickerOwnProps | 'id'>;
export {};
