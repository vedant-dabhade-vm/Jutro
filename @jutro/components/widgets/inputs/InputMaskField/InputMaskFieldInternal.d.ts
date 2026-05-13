/**
 * Renders an input field with a mask that you can control through props.
 * @typedef {typeof InputMaskFieldInternal.propTypes} InputMaskFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<InputMaskFieldPropTypes>>
 *     InputMaskField_DEPRECATED
 */
export class InputMaskFieldInternal extends FieldComponent<PropTypes.InferProps<{
    /**
     * The string that formats the mask to display, for example 999-999-9999. By default '9' indicates a number,
     * 'a' a letter and '*' a number or a letter. You can escape the special characters with a backslash.
     */
    mask: PropTypes.Validator<string>;
    /**
     * The character used in the mask, for example `x` combined with `mask=99-99` displays `xx-xx`. If empty,
     * the mask restrictions are still enforced, but the mask is not visible.
     * NOTE: Mask char should not be the same as one of the possible input characters because this can generate unintended incorrect values.
     */
    maskChar: PropTypes.Requireable<string>;
    /**
     * If true, the mask is always visible, if false, the field will display the placeholder when not focused and empty.
     */
    alwaysShowMask: PropTypes.Requireable<boolean>;
    /**
     * A map of special mask formatting characters and the corresponding regular expressions the input must satisfy
     */
    formatChars: PropTypes.Requireable<object>;
    /**
     * A callback invoked from `getValidationMessages`, should return an array of error messages
     */
    onGetValidationMessages: PropTypes.Requireable<(...args: any[]) => any>;
    /**
     * If set to true, the mask input will work in insert mode instead of overwrite mode.
     * If maskChar is empty, the input always works in insert mode.
     */
    insertMode: PropTypes.Requireable<boolean>;
    /**
     * Message props(error message/aria-label)
     */
    messageProps: PropTypes.Requireable<PropTypes.InferProps<{
        /**
         * Validation message for incomplete input field
         */
        incompleteInput: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    }>>;
    /**
     * Value to display in the component
     */
    value: PropTypes.Requireable<string>;
    id: PropTypes.Validator<string>;
    label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabelId: PropTypes.Requireable<string>;
    tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
    placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    required: PropTypes.Requireable<boolean | (unknown[] & {
        0: boolean;
        1: import("@jutro/prop-types").IntlMessageShape | null | undefined;
        length: number;
    })>;
    schemaRequired: PropTypes.Requireable<boolean>;
    readOnly: PropTypes.Requireable<boolean>;
    disabled: PropTypes.Requireable<boolean>;
    nullable: PropTypes.Requireable<boolean>;
    visible: PropTypes.Requireable<boolean>;
    defaultValue: PropTypes.Requireable<any>;
    autoTrim: PropTypes.Requireable<boolean>;
    onValueChange: PropTypes.Requireable<(...args: any[]) => any>;
    onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
    onBlur: PropTypes.Requireable<(...args: any[]) => any>;
    onFocus: PropTypes.Requireable<(...args: any[]) => any>;
    model: PropTypes.Requireable<object>;
    path: PropTypes.Requireable<string>;
    showErrors: PropTypes.Requireable<boolean>;
    showRequired: PropTypes.Requireable<boolean>;
    showOptional: PropTypes.Requireable<boolean>;
    validationMessages: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
    layout: PropTypes.Requireable<string>;
    hideLabel: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    contentContainerClassName: PropTypes.Requireable<string>;
    controlClassName: PropTypes.Requireable<string>;
    labelClassName: PropTypes.Requireable<string>;
    secondaryLabelClassName: PropTypes.Requireable<string>;
    labelContainerClassName: PropTypes.Requireable<string>;
    showValidationIcon: PropTypes.Requireable<boolean>;
    dataPath: PropTypes.Requireable<string>;
    validator: PropTypes.Requireable<PropTypes.InferProps<{
        pattern: PropTypes.Validator<string>;
        message: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
    }>>;
    requiredFieldValidationMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    successMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    labelPosition: PropTypes.Requireable<string>;
    phone: PropTypes.Requireable<object>;
    phoneWide: PropTypes.Requireable<object>;
    tablet: PropTypes.Requireable<object>;
    inputType: PropTypes.Requireable<string>;
    testId: PropTypes.Requireable<string>;
    registerValidation: PropTypes.Validator<any>;
    enableMultipleValidation: PropTypes.Validator<any>; /**
     * Custom beforeMaskedValueChange (see react-input-mask documentation for details) allowing for notifying value after initialization.
     * This newState parameter contains the formatted value even if the value in props was not formatted.
     *
     * @param {object} newState - New input state
     * @param {object} oldState - Input state before change
     * @param {string} userInput - Raw entered or pasted string
     * @param {object} maskOptions - Mask options
     *
     * @returns {object} formatted value along with selection
     */
    validateOnUnmount: PropTypes.Requireable<boolean>;
}>> {
    static propTypes: {
        /**
         * The string that formats the mask to display, for example 999-999-9999. By default '9' indicates a number,
         * 'a' a letter and '*' a number or a letter. You can escape the special characters with a backslash.
         */
        mask: PropTypes.Validator<string>;
        /**
         * The character used in the mask, for example `x` combined with `mask=99-99` displays `xx-xx`. If empty,
         * the mask restrictions are still enforced, but the mask is not visible.
         * NOTE: Mask char should not be the same as one of the possible input characters because this can generate unintended incorrect values.
         */
        maskChar: PropTypes.Requireable<string>;
        /**
         * If true, the mask is always visible, if false, the field will display the placeholder when not focused and empty.
         */
        alwaysShowMask: PropTypes.Requireable<boolean>;
        /**
         * A map of special mask formatting characters and the corresponding regular expressions the input must satisfy
         */
        formatChars: PropTypes.Requireable<object>;
        /**
         * A callback invoked from `getValidationMessages`, should return an array of error messages
         */
        onGetValidationMessages: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * If set to true, the mask input will work in insert mode instead of overwrite mode.
         * If maskChar is empty, the input always works in insert mode.
         */
        insertMode: PropTypes.Requireable<boolean>;
        /**
         * Message props(error message/aria-label)
         */
        messageProps: PropTypes.Requireable<PropTypes.InferProps<{
            /**
             * Validation message for incomplete input field
             */
            incompleteInput: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        /**
         * Value to display in the component
         */
        value: PropTypes.Requireable<string>;
        id: PropTypes.Validator<string>;
        label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabelId: PropTypes.Requireable<string>;
        tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
        placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        required: PropTypes.Requireable<boolean | (unknown[] & {
            0: boolean;
            1: import("@jutro/prop-types").IntlMessageShape | null | undefined;
            length: number;
        })>;
        schemaRequired: PropTypes.Requireable<boolean>;
        readOnly: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        nullable: PropTypes.Requireable<boolean>;
        visible: PropTypes.Requireable<boolean>;
        defaultValue: PropTypes.Requireable<any>;
        autoTrim: PropTypes.Requireable<boolean>;
        onValueChange: PropTypes.Requireable<(...args: any[]) => any>;
        onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        model: PropTypes.Requireable<object>;
        path: PropTypes.Requireable<string>;
        showErrors: PropTypes.Requireable<boolean>;
        showRequired: PropTypes.Requireable<boolean>;
        showOptional: PropTypes.Requireable<boolean>;
        validationMessages: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
        layout: PropTypes.Requireable<string>;
        hideLabel: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
        contentContainerClassName: PropTypes.Requireable<string>;
        controlClassName: PropTypes.Requireable<string>;
        labelClassName: PropTypes.Requireable<string>;
        secondaryLabelClassName: PropTypes.Requireable<string>;
        labelContainerClassName: PropTypes.Requireable<string>;
        showValidationIcon: PropTypes.Requireable<boolean>;
        dataPath: PropTypes.Requireable<string>;
        validator: PropTypes.Requireable<PropTypes.InferProps<{
            pattern: PropTypes.Validator<string>;
            message: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
        }>>;
        requiredFieldValidationMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        successMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        labelPosition: PropTypes.Requireable<string>;
        phone: PropTypes.Requireable<object>;
        phoneWide: PropTypes.Requireable<object>;
        tablet: PropTypes.Requireable<object>;
        inputType: PropTypes.Requireable<string>;
        testId: PropTypes.Requireable<string>;
        registerValidation: PropTypes.Validator<any>;
        enableMultipleValidation: PropTypes.Validator<any>; /**
         * Custom beforeMaskedValueChange (see react-input-mask documentation for details) allowing for notifying value after initialization.
         * This newState parameter contains the formatted value even if the value in props was not formatted.
         *
         * @param {object} newState - New input state
         * @param {object} oldState - Input state before change
         * @param {string} userInput - Raw entered or pasted string
         * @param {object} maskOptions - Mask options
         *
         * @returns {object} formatted value along with selection
         */
        validateOnUnmount: PropTypes.Requireable<boolean>;
    };
    static defaultProps: {
        maskChar: string;
        formatChars: {
            9: string;
            a: string;
            '*': string;
        };
        autoTrim: boolean;
        required: boolean;
        schemaRequired: boolean;
        readOnly: boolean;
        disabled: boolean;
        showErrors: boolean;
        hideLabel: boolean;
        showValidationIcon: boolean;
        dataPath: string;
        labelPosition: string;
        dataType: string;
    };
    static getDerivedStateFromProps(nextProps: any, prevState: any): Record<string, any> | null;
    /**
     * Obtain a parsed input mask as displayed on the input when value is empty and
     * a map of all the placeholder chars with validation patterns.
     *
     * @param {string} mask the mask string
     * @param {string} maskChar the mask char
     * @param {object} formatChars formatting characters and patterns
     * @returns {object} parsed masked string and the pattern map
     */
    static parseMask(mask: string, maskChar: string, formatChars: object): object;
    constructor(props: any);
    noDeprecationWarnings: string;
    state: {};
    applyMaskOnValue(value: any): any;
    /**
     * Tests if input is complete (all mask chars are substituted with values)
     * If the maskChar itself is a valid value, positions with the maskChar are treated
     * as populated.
     *
     * @param {string} value the value to be tested
     * @returns {boolean}
     */
    isComplete(value: string): boolean;
    /**
     * Saves initial value from input mask
     *
     * @param {event} event - onChange event
     */
    customHandleChange: (event: Event | undefined) => void;
    getValidationConfig(rulesConfig: any): any;
    getValidationMessages(value?: any): any;
    /**
     * Tests if component is empty
     * @override
     *
     * @returns {boolean}
     */
    override isEmpty(): boolean;
    /**
     * Custom beforeMaskedValueChange (see react-input-mask documentation for details) allowing for notifying value after initialization.
     * This newState parameter contains the formatted value even if the value in props was not formatted.
     *
     * @param {object} newState - New input state
     * @param {object} oldState - Input state before change
     * @param {string} userInput - Raw entered or pasted string
     * @param {object} maskOptions - Mask options
     *
     * @returns {object} formatted value along with selection
     */
    beforeMaskedValueChange: (newState: object, oldState: object, userInput: string, maskOptions: object) => object;
    /**
     * Prevents moving cursor when userInput equals the maskChar
     *
     * @param {object} newState - New input state
     * @param {object} oldState - Input state before change
     * @param {string} userInput - Raw entered or pasted string
     *
     * @returns {object} old or new state depending on the userInput
     */
    preventUnnecessaryCursorMovement: (newState: object, oldState: object, userInput: string) => object;
    /**
     * Render control for this component.
     *
     * @param {object} breakpointProps - breakpoint-specific props
     *
     * @returns {React.ReactElement} JSX for the control
     */
    renderControl(breakpointProps: object, { isValid }: {
        isValid: any;
    }): React.ReactElement;
}
export namespace InputMaskFieldInternal {
    const displayName: string;
}
/**
 * Renders an input field with a mask that you can control through props.
 */
export type InputMaskFieldPropTypes = typeof InputMaskFieldInternal.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../FieldComponent/FieldComponent_DEPRECATED";
