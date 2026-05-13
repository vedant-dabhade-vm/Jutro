/**
 * Renders an input element.
 * @typedef {typeof InputField.propTypes} InputFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<InputFieldPropTypes>>
 * @extends FieldIcon
 */
export class InputField extends FieldComponent<PropTypes.InferProps<{
    /**
     * Callback to call when the Enter key is pressed
     */
    onEnter: PropTypes.Requireable<(...args: any[]) => any>;
    /**
     * If set to false, the input field is read-only, but the user can tab
     * to it, highlight it, and copy the text from it
     */
    editable: PropTypes.Requireable<boolean>;
    /**
     * This name will be passed to the input name attribute and switched on
     * autocomplete, if this prop is not set, the name attribute is set to id by
     * default and autocomplete is off
     */
    name: PropTypes.Requireable<string>;
    /**
     * A pattern that must be followed for validation purposes. (This can only be used with `@jutro/validation`).
     * Use some of the available presets or define your own regex pattern to test against.
     * @deprecated Please do not use pattern as it is used by @jutro/validation package that was deprecated
     */
    pattern: PropTypes.Validator<any>;
    className: React.Validator<string | null | undefined>;
    children?: React.Validator<PropTypes.ReactNodeLike> | undefined;
    icon?: React.Validator<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined> | null | undefined> | undefined;
    disabled: React.Validator<boolean | null | undefined>;
    iconPosition?: React.Validator<string | null | undefined> | undefined;
    /**
     * String or number passed as value
     */
    value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    /**
     * Default value
     */
    defaultValue: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    /**
     * Max length for the input field
     */
    maxLength: PropTypes.Requireable<number>;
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
    nullable: PropTypes.Requireable<boolean>;
    visible: PropTypes.Requireable<boolean>;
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
    messageProps: PropTypes.Requireable<PropTypes.InferProps<{
        requiredField: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    }>>;
    labelPosition: PropTypes.Requireable<string>;
    phone: PropTypes.Requireable<object>;
    phoneWide: PropTypes.Requireable<object>;
    tablet: PropTypes.Requireable<object>;
    inputType: PropTypes.Requireable<string>;
    testId: PropTypes.Requireable<string>;
    registerValidation: PropTypes.Validator<any>;
    enableMultipleValidation: PropTypes.Validator<any>;
    validateOnUnmount: PropTypes.Requireable<boolean>;
}>> {
    static propTypes: {
        /**
         * Callback to call when the Enter key is pressed
         */
        onEnter: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * If set to false, the input field is read-only, but the user can tab
         * to it, highlight it, and copy the text from it
         */
        editable: PropTypes.Requireable<boolean>;
        /**
         * This name will be passed to the input name attribute and switched on
         * autocomplete, if this prop is not set, the name attribute is set to id by
         * default and autocomplete is off
         */
        name: PropTypes.Requireable<string>;
        /**
         * A pattern that must be followed for validation purposes. (This can only be used with `@jutro/validation`).
         * Use some of the available presets or define your own regex pattern to test against.
         * @deprecated Please do not use pattern as it is used by @jutro/validation package that was deprecated
         */
        pattern: PropTypes.Validator<any>;
        className: React.Validator<string | null | undefined>;
        children?: React.Validator<PropTypes.ReactNodeLike> | undefined;
        icon?: React.Validator<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined> | null | undefined> | undefined;
        disabled: React.Validator<boolean | null | undefined>;
        iconPosition?: React.Validator<string | null | undefined> | undefined;
        /**
         * String or number passed as value
         */
        value: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        /**
         * Default value
         */
        defaultValue: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        /**
         * Max length for the input field
         */
        maxLength: PropTypes.Requireable<number>;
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
        nullable: PropTypes.Requireable<boolean>;
        visible: PropTypes.Requireable<boolean>;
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
        messageProps: PropTypes.Requireable<PropTypes.InferProps<{
            requiredField: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        labelPosition: PropTypes.Requireable<string>;
        phone: PropTypes.Requireable<object>;
        phoneWide: PropTypes.Requireable<object>;
        tablet: PropTypes.Requireable<object>;
        inputType: PropTypes.Requireable<string>;
        testId: PropTypes.Requireable<string>;
        registerValidation: PropTypes.Validator<any>;
        enableMultipleValidation: PropTypes.Validator<any>;
        validateOnUnmount: PropTypes.Requireable<boolean>;
    };
    static defaultProps: {
        editable: boolean;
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
    static displayName: string;
    constructor(...props: any[]);
    noDeprecationWarnings: string;
    inputRef: React.RefObject<any>;
    handleClick: (evt: React.KeyboardEvent<Element>) => void;
    getValidationConfig(): any;
    focus(): void;
    /**
     * Render control for this component.
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @param {object} options - rendering options (like 'isInvalid', 'isValid', etc)
     *
     * @returns {React.ReactElement} JSX for the control
     */
    renderControl(breakpointProps: object, options: object): React.ReactElement;
}
/**
 * Renders an input element.
 */
export type InputFieldPropTypes = typeof InputField.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../../widgets/inputs/FieldComponent/FieldComponent_DEPRECATED";
