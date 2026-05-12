import type { Placement } from '@popperjs/core';
import { IntlShape } from '@jutro/locale';
import type { DataTypeShapeWithDateTime, DateFormats, DatePropValidationShape, DateValueShape, IntlMessageShape, StringPropValidationShape, ValidationMessageShapeType } from '@jutro/prop-types';
import { FieldComponentProps, FieldIconProps } from '../FieldComponent/types';
import type { GenericDatePickerProps } from './GenericDatePicker/GenericDatePicker';
type ErrorMessageType = Record<string, ValidationMessageShapeType | IntlMessageShape>;
type DateFieldCustomProps = Omit<FieldComponentProps, 'autoTrim'> & Omit<FieldIconProps, 'iconPosition'> & {
    /**
     * Used to identify the component
     */
    id?: string;
    /**
     * Display today button
     */
    todayButtonText?: IntlMessageShape;
    /**
     * Max date
     */
    maxDate?: DatePropValidationShape;
    /**
     * Min date
     */
    minDate?: DatePropValidationShape;
    /**
     * Max year used when showYearPicker is set to true
     */
    maxYear?: DatePropValidationShape;
    /**
     * Min year used when showYearPicker is set to true
     */
    minYear?: DatePropValidationShape;
    /**
     * Date to display
     */
    value?: DateValueShape;
    /**
     * Format of the value
     */
    dataType?: DataTypeShapeWithDateTime;
    /**
     * HTML5 native autoComplete support
     */
    autoComplete?: boolean;
    /**
     * Popper placement option
     */
    popperPlacement?: Placement;
    /**
     * Format of date input used for masking. e.g. 'd/M/yyyy'
     * d - day
     * M - month
     * y - year
     * By default it is generated based on user's locale, and
     * it is recommended to not set it manually
     *
     * Prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as undefined or desired mask and the second value as the custom message. For example: [undefined, "a custom message"].
     */
    inputFormat?: StringPropValidationShape;
    /**
     * The readonly date format: 'short', 'long', 'abbreviated' or 'full'
     */
    displayFormat?: DateFormats;
    /**
     * Theme config to apply
     * @deprecated Prop 'theme' is unused and has no effect.
     */
    theme?: Record<string, unknown>;
    /**
     * Should dropdown be initially opened
     */
    isInitiallyOpen?: boolean;
    /**
     * Should display the calendar pop-over
     */
    showCalendar?: boolean;
    /**
     * This name will be passed to input name attribute and switched on autocomplete
     */
    name?: string;
    /**
     * Error message to display
     */
    errorMessage?: ErrorMessageType;
    /**
     * Hide mask when filling the field
     */
    noMask?: boolean;
    /**
     * Start date of date range
     */
    startDate?: DateValueShape;
    /**
     * End date of date range
     */
    endDate?: DateValueShape;
    /**
     * Indicates higher bounds of date range
     */
    selectsStart?: boolean;
    /**
     * Indicates lower bounds of date range
     */
    selectsEnd?: boolean;
};
export type DateFieldProps = Omit<Partial<GenericDatePickerProps>, keyof DateFieldCustomProps> & DateFieldCustomProps;
export type DateFieldInternalProps = Omit<DateFieldProps, 'inputFormat'> & Required<Pick<DateFieldProps, 'inputFormat'>> & {
    locale: Locale;
    localeCode?: string;
    intl?: IntlShape;
};
export {};
