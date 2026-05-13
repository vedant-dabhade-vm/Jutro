import React from 'react';
import type { DataTypeShapeWithDateTime, DateFormats, DatePropValidationShape, DateValueShape, StringPropValidationShape } from '@jutro/prop-types';
import { FieldComponentProps } from '../../FieldComponent/types';
export type SimpleDateFieldProps = Omit<FieldComponentProps, 'value'> & {
    /**
     * Date to display
     */
    value?: DateValueShape;
    /**
     * Format of the value
     */
    dataType?: DataTypeShapeWithDateTime;
    /**
     * Format of date input used for field order. e.g. 'd/M/yyyy'
     * d - day
     * M - month
     * y - year
     * By default it is generated based on user's locale, and
     * it is recommended to not set it manually
     *
     * Prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as undefined or
     * desired format and the second value as the custom message.
     * For example: [undefined, "a custom message"].
     */
    inputFormat?: StringPropValidationShape;
    /**
     * Format of the year displayed in the field. Determine whether year
     * should be two of four digits.
     */
    yearFormat?: 'yy' | 'yyyy';
    /**
     * The readonly date format: 'short', 'long', 'abbreviated' or 'full'
     */
    displayFormat?: DateFormats;
    /**
     * Used by @jutro/validation package: Sets maxDate validation on DateField.
     * This prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as true and the second value as the custom message.
     * For example: maxDate: [SomeDate, "a custom message"].
     */
    maxDate?: DatePropValidationShape;
    /**
     * Used by @jutro/validation package: Sets minDate validation on DateField.
     * This prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as true and the second value as the custom message.
     * For example: minDate: [SomeDate, "a custom message"].
     */
    minDate?: DatePropValidationShape;
    /**
     * If true focus will be automatically switched between fields when typing
     */
    autoFocus?: boolean;
    /**
     * Data attribute that specifies the data-testid used in testing. If not provided, the data attribute is set to id.
     * Each of the inputs has data-testid with a suffix, either '-month', '-day' or '-year'.
     * Element wrapping the inputs has data-testid without any suffix.
     */
    testId?: string;
};
export declare const SimpleDateFieldWrapped: React.FC<SimpleDateFieldProps>;
/**
 * @deprecated since v10.5.0
 */
export declare const SimpleDateField: React.FC<SimpleDateFieldProps>;
