import React, { ReactElement } from 'react';
import DatePicker from 'react-datepicker';
import { DateValueShape, IntlMessageShape } from '@jutro/prop-types';
import { FieldComponent } from '../../FieldComponent/FieldComponent_DEPRECATED';
import { DateFieldInternalProps } from '../types';
import type { GenericDatePickerProps } from '../GenericDatePicker/GenericDatePicker';
type HeaderComponent = GenericDatePickerProps['renderCustomHeader'];
type DateFieldInternalNewState = {
    /**
     * Store focused in state to format value passed to DateField
     * after user exits the field
     */
    isFocused: boolean;
    focused: boolean;
    isValidDate: boolean;
    /**
     * Store the entered value to let user modify it in case its not in correct format
     */
    userInput?: string;
    prevValue?: DateValueShape;
};
type ValidationImplementationType = {
    getValidationMessages(...args: any[]): any;
    handleChangeRaw(evt: React.ChangeEvent<HTMLInputElement>): any;
    handleDateChange(date: Date): any;
    getValue(value?: DateValueShape): any;
};
export declare const MIN_DEFAULT_YEAR = 1900;
export declare const MAX_DEFAULT_YEAR = 2100;
/**
 * Allows the user to either type or select a date. Displays them according to locale settings.
 */
export declare class DateFieldInternal extends FieldComponent<DateFieldInternalProps> {
    datePickerRef: React.MutableRefObject<DatePicker | null>;
    userInput: string | undefined;
    ongoingUserInput: boolean;
    validationImplementation: ValidationImplementationType;
    noDeprecationWarnings: string;
    constructor(props: DateFieldInternalProps);
    static displayName: string;
    state: DateFieldInternalNewState;
    render(): ReactElement;
    validationDependencyProps: string[];
    getValue(value?: DateValueShape): DateValueShape;
    getFormat(format?: import("@jutro/prop-types").StringPropValidationShape): string;
    /**
     * Convert the date object returned by the datepicker to
     * the expected format based on dataType props.
     *
     * @param {object} [value] - date object
     * @returns {object} - string or date object, always a UTC date
     */
    formatValue: (value: Date) => Partial<DateValueShape>;
    /**
     * Handles user triggered date changes
     *
     * @param {Date} [date] the date that the value was changed to
     */
    handleDateChange: (date: Date) => void;
    /**
     * Called with a value when the input is edited manually or date is selected
     *
     * @param {object} [evt] - the event that triggers the change
     */
    handleChangeRaw: (evt: React.ChangeEvent<HTMLInputElement>) => void;
    /**
     * Get the validation messages to display.
     * If field is 'required' and no validation message is provided, it is added
     *
     * @returns {Array<any>} validation messages
     */
    getValidationMessages(...args: any[]): any;
    getValidationConfig(): any;
    /**
     * Get the placeholder to display.
     * If no placeholder is provided it returns date format for locale.
     *
     * @param {intlMessageShape} [placeholder] placeholder provided by props
     * @returns {string} placeholder
     */
    getPlaceholderOrDefault(placeholder: IntlMessageShape | undefined | null): string;
    /**
     * Format displaying date using Intl
     */
    getInputValue(): string | undefined;
    /**
     * Renders custom header.
     *
     * @param {object} [props] - props for custom header
     *
     * @returns {React.ReactElement} - the resulting rendered header
     */
    renderCustomHeader: HeaderComponent;
    handleFocus: (evt: React.FocusEvent<HTMLInputElement>) => void;
    handleBlur: (evt: React.FocusEvent<HTMLInputElement>) => void;
    /**
     * set focus on select to prevent mishandling of focus state when clicking on elements in the custom header
     */
    setFocus: () => void;
    /**
     * Render readonly control for this component.
     * @param {object} breakpointProps - breakpoint-specific props
     * @returns {React.ReactElement} JSX for the control
     */
    renderControlReadOnly(breakpointProps: DateFieldInternalProps): ReactElement;
    /**
     * Render the control
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @param {object} [options] - some options?
     * @returns {React.ReactElement} - The resulting rendered DateField
     */
    renderControl(breakpointProps: DateFieldInternalProps, options: {
        labelId?: string;
        isValid?: boolean;
    }): ReactElement;
    static getDerivedStateFromProps(props: DateFieldInternalProps, state: DateFieldInternalNewState): Partial<DateFieldInternalNewState> | null;
}
export {};
