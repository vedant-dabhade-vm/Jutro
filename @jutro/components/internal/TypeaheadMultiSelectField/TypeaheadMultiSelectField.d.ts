/**
 * Renders a multi-select input where the user can type to match
 * from any of the predefined values. As the user types, the text
 * is matched against the available values to display choices.
 *
 * @typedef {typeof TypeaheadMultiSelectField.propTypes} TypeaheadMultiSelectFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<TypeaheadMultiSelectFieldPropTypes>>
 */
export class TypeaheadMultiSelectField extends FieldComponent<PropTypes.InferProps<{
    /**
     * List of values that the user can select from.
     *
     * `name` - the text to display, for example 'Married', 'Single'
     * `code` - the value that is sent on submit.
     * `isDisabled` - if option should be disabled pass the key with boolean true value
     */
    availableValues: PropTypes.Requireable<(NonNullable<PropTypes.InferProps<{
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined> | null | undefined)[]>;
    /**
     * The list of codes that are selected. Each code is matched
     * against the codes in `availableValues` to retrieve a `name` to display
     */
    value: PropTypes.Requireable<NonNullable<NonNullable<string | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined> | (NonNullable<string | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined> | null | undefined)[] | null | undefined>>;
    /**
     * The format of the items in the value array
     */
    dataType: React.Requireable<string>;
    /**
     * If true, the user can create new values
     */
    allowNew: PropTypes.Requireable<boolean>;
    /**
     * The message to display when there are no options that match
     * the text the user enters.
     */
    noOptionsMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    /**
     * The message to display when a new option is being created by the user.
     * Pass `createNewMessage` with the {message} placeholder for example: 'New option: {message}'.
     */
    createNewMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    /**
     * Separator displayed in the list of values in readonly mode
     */
    readOnlySeparator: PropTypes.Requireable<string>;
    /**
     * If true, the user can only select one option
     */
    singleSelect: PropTypes.Requireable<boolean>;
    /**
     * If true, the dropdown indicator is sticky
     */
    stickyIndicator: PropTypes.Requireable<boolean>;
    /**
     * Default true; and if set to false, it will bypass menuPortalTarget prop in SelectComponent
     */
    usePortal: PropTypes.Requireable<boolean>;
    /**
     * If true, the dropdown is initially open
     */
    isInitiallyOpen: PropTypes.Requireable<boolean>;
    /**
     * Function for asynchronous data loading
     */
    onLoadValues: PropTypes.Requireable<(...args: any[]) => any>;
    /**
     * Map of CSS class names for overriding individual parts of this component's styles
     */
    internalClassNames: PropTypes.Requireable<PropTypes.InferProps<{
        control: PropTypes.Requireable<string>;
        controlFocused: PropTypes.Requireable<string>;
        menuList: PropTypes.Requireable<string>;
        option: PropTypes.Requireable<string>;
        selectIcon: PropTypes.Requireable<string>;
        optionDisabled: PropTypes.Requireable<string>;
        focusedDisabled: PropTypes.Requireable<string>;
    }>>;
    id: PropTypes.Validator<string>;
    label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabelId: PropTypes.Requireable<string>;
    tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
    /**
     * If true, the dropdown is initially open
     */
    placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>; /**
     * Function for asynchronous data loading
     */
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
    static defaultProps: {
        dataType: string;
        usePortal: boolean;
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
    };
    static propTypes: {
        /**
         * List of values that the user can select from.
         *
         * `name` - the text to display, for example 'Married', 'Single'
         * `code` - the value that is sent on submit.
         * `isDisabled` - if option should be disabled pass the key with boolean true value
         */
        availableValues: PropTypes.Requireable<(NonNullable<PropTypes.InferProps<{
            isDisabled: PropTypes.Requireable<boolean>;
            id?: React.Validator<string | number | null | undefined> | undefined;
            displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | PropTypes.InferProps<{
            isDisabled: PropTypes.Requireable<boolean>;
            code?: React.Validator<string | number | null | undefined> | undefined;
            name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | null | undefined> | null | undefined)[]>;
        /**
         * The list of codes that are selected. Each code is matched
         * against the codes in `availableValues` to retrieve a `name` to display
         */
        value: PropTypes.Requireable<NonNullable<NonNullable<string | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined> | (NonNullable<string | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined> | null | undefined)[] | null | undefined>>;
        /**
         * The format of the items in the value array
         */
        dataType: React.Requireable<string>;
        /**
         * If true, the user can create new values
         */
        allowNew: PropTypes.Requireable<boolean>;
        /**
         * The message to display when there are no options that match
         * the text the user enters.
         */
        noOptionsMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        /**
         * The message to display when a new option is being created by the user.
         * Pass `createNewMessage` with the {message} placeholder for example: 'New option: {message}'.
         */
        createNewMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        /**
         * Separator displayed in the list of values in readonly mode
         */
        readOnlySeparator: PropTypes.Requireable<string>;
        /**
         * If true, the user can only select one option
         */
        singleSelect: PropTypes.Requireable<boolean>;
        /**
         * If true, the dropdown indicator is sticky
         */
        stickyIndicator: PropTypes.Requireable<boolean>;
        /**
         * Default true; and if set to false, it will bypass menuPortalTarget prop in SelectComponent
         */
        usePortal: PropTypes.Requireable<boolean>;
        /**
         * If true, the dropdown is initially open
         */
        isInitiallyOpen: PropTypes.Requireable<boolean>;
        /**
         * Function for asynchronous data loading
         */
        onLoadValues: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * Map of CSS class names for overriding individual parts of this component's styles
         */
        internalClassNames: PropTypes.Requireable<PropTypes.InferProps<{
            control: PropTypes.Requireable<string>;
            controlFocused: PropTypes.Requireable<string>;
            menuList: PropTypes.Requireable<string>;
            option: PropTypes.Requireable<string>;
            selectIcon: PropTypes.Requireable<string>;
            optionDisabled: PropTypes.Requireable<string>;
            focusedDisabled: PropTypes.Requireable<string>;
        }>>;
        id: PropTypes.Validator<string>;
        label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabelId: PropTypes.Requireable<string>;
        tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
        /**
         * If true, the dropdown is initially open
         */
        placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>; /**
         * Function for asynchronous data loading
         */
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
    constructor(props: any);
    selectRef: React.RefObject<any>;
    noDeprecationWarnings: string;
    componentDidUpdate(prevProps: any): void;
    /**
     * allowNewValue
     * @param {object} value - new value being entered
     * @returns {boolean} true if new values are allowed and it doesn't match an existing one
     */
    allowNewValue: (value: object) => boolean;
    renderSelect(props: any): React.JSX.Element;
    /**
     * Renders the control
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @param {object} options
     * @returns {React.ReactElement} - rendered component
     */
    renderControl(breakpointProps: object, { isValid, labelId }?: object): React.ReactElement;
    /**
     * onChange callback passed to Select
     *
     * @param {object[]} value - the value of the control
     * @param {string} value.name
     * @param {string} value.code
     */
    handleOnChangeMulti: (value: {
        name: string;
        code: string;
    }) => void;
    beforeValue: any;
    /**
     * onChange callback passed to Select
     *
     * @param {object[]} value - the value of the control
     * @param {string} value.name
     * @param {string} value.code
     * @param {object} action - the action type (clear, blur, ect.)
     */
    handleOnChangeSingle: (value: {
        name: string;
        code: string;
    }, action: object) => void;
    isEmpty(): boolean;
    /**
     * Gets the option display text.
     * Needs to handle the internal option.label format of the Creatable component
     * when new values are created.
     *
     * @param {object} option
     *
     * @returns {string} - the text to display
     */
    getOptionLabel: (option: object) => string;
    /**
     * Gets the option value
     * Needs to handle the internal option.value format of the Creatable component
     * when new values are created.
     *
     * @param {object} option
     *
     * @returns {string} - the value that indicates user choice
     */
    getOptionValue: (option: object) => string;
    /**
     * Translates array of available values. Uses memoization.
     *
     * @param {object[]} availableValues
     *
     * @returns {object[]} - the translated available values
     */
    translateAvailableValues: import("memoize-one").MemoizedFn<(this: any, availableValues: any) => any>;
    /**
     * Transforms array of codes/name code pairs into array of code/name structures. Uses memoization
     *
     * @param {string[]|object[]} valueProp
     * @param {object[]} availableValues
     * @param {string} dataType
     *
     * @returns {object[]} - the values that match available values and transformed to structures
     */
    transformValueProp: import("memoize-one").MemoizedFn<(this: any, value: any, availableValues: any, dataType: any) => any>;
}
/**
 * Renders a multi-select input where the user can type to match
 * from any of the predefined values. As the user types, the text
 * is matched against the available values to display choices.
 */
export type TypeaheadMultiSelectFieldPropTypes = typeof TypeaheadMultiSelectField.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../../widgets/inputs/FieldComponent/FieldComponent_DEPRECATED";
