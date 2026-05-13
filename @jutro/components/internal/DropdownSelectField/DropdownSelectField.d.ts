/**
 * Renders a dropdown where the user can select one of the values. You specify the allowed values and the
 * action using props.
 *
 * @typedef {typeof DropdownSelectField.propTypes} DropdownSelectFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<DropdownSelectFieldPropTypes>>
 */
export class DropdownSelectField extends FieldComponent<PropTypes.InferProps<{
    /**
     * Selected item value
     */
    value: PropTypes.Requireable<NonNullable<string | number | boolean | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined>>;
    /**
     * Default value to set if there is no value present
     */
    defaultValue: PropTypes.Requireable<NonNullable<string | number | boolean | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined>>;
    /**
     * The format of the value
     */
    dataType: React.Requireable<string>;
    /**
     * Array of choice objects to display; choice objects contain 'code' and 'name'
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
     * Node to render when the 'other' value is selected, as processed by the `MetadataContent` component
     * (won't be rendered when value is not 'other')
     */
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Map of CSS class names for overriding individual parts of this component's styles
     */
    internalClassNames: PropTypes.Requireable<PropTypes.InferProps<{
        control: PropTypes.Requireable<string>;
        controlFocused: PropTypes.Requireable<string>;
        menuList: PropTypes.Requireable<string>;
        option: PropTypes.Requireable<string>;
        selectIcon: PropTypes.Requireable<string>; /**
         * Function to generate option label based on its value
         */
        optionDisabled: PropTypes.Requireable<string>;
        focusedDisabled: PropTypes.Requireable<string>;
    }>>;
    /**
     * When set to `true`, the list of options will include the placeholder text and it will be the first option.
     */
    alwaysShowPlaceholder: PropTypes.Requireable<boolean>;
    /**
     * Allows you to type in the drop-down field to find options.
     */
    searchable: PropTypes.Requireable<boolean>;
    /**
     * Determines whether the drop-down list is initially opened
     */
    isInitiallyOpen: PropTypes.Requireable<boolean>;
    /**
     * Default true; and if set to false, it will bypass menuPortalTarget prop in SelectComponent
     */
    usePortal: PropTypes.Requireable<boolean>;
    /**
     * Map of customized components to display parts of dropdown (value, options...)
     */
    components: PropTypes.Requireable<object>;
    /**
     * Function to generate option label based on its value
     */
    getOptionLabel: PropTypes.Requireable<(...args: any[]) => any>;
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
    static propTypes: {
        /**
         * Selected item value
         */
        value: PropTypes.Requireable<NonNullable<string | number | boolean | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined>>;
        /**
         * Default value to set if there is no value present
         */
        defaultValue: PropTypes.Requireable<NonNullable<string | number | boolean | import("@jutro/prop-types").AvailableValueObjectShape | null | undefined>>;
        /**
         * The format of the value
         */
        dataType: React.Requireable<string>;
        /**
         * Array of choice objects to display; choice objects contain 'code' and 'name'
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
         * Node to render when the 'other' value is selected, as processed by the `MetadataContent` component
         * (won't be rendered when value is not 'other')
         */
        children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        /**
         * Map of CSS class names for overriding individual parts of this component's styles
         */
        internalClassNames: PropTypes.Requireable<PropTypes.InferProps<{
            control: PropTypes.Requireable<string>;
            controlFocused: PropTypes.Requireable<string>;
            menuList: PropTypes.Requireable<string>;
            option: PropTypes.Requireable<string>;
            selectIcon: PropTypes.Requireable<string>; /**
             * Function to generate option label based on its value
             */
            optionDisabled: PropTypes.Requireable<string>;
            focusedDisabled: PropTypes.Requireable<string>;
        }>>;
        /**
         * When set to `true`, the list of options will include the placeholder text and it will be the first option.
         */
        alwaysShowPlaceholder: PropTypes.Requireable<boolean>;
        /**
         * Allows you to type in the drop-down field to find options.
         */
        searchable: PropTypes.Requireable<boolean>;
        /**
         * Determines whether the drop-down list is initially opened
         */
        isInitiallyOpen: PropTypes.Requireable<boolean>;
        /**
         * Default true; and if set to false, it will bypass menuPortalTarget prop in SelectComponent
         */
        usePortal: PropTypes.Requireable<boolean>;
        /**
         * Map of customized components to display parts of dropdown (value, options...)
         */
        components: PropTypes.Requireable<object>;
        /**
         * Function to generate option label based on its value
         */
        getOptionLabel: PropTypes.Requireable<(...args: any[]) => any>;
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
    static defaultProps: {
        availableValues: never[];
        placeholder: {
            id: string;
            defaultMessage: string;
        };
        dataType: string;
        searchable: boolean;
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
    static isContentVisible(value: any): boolean;
    constructor(props: any);
    noDeprecationWarnings: string;
    getNewValue({ id, value }: {
        id: any;
        value: any;
    }): any;
    /**
     * Handler function for when the select field value is changed
     * @param {object} value - value that is passed when a change occurs
     */
    handleOnChange: (value: object) => void;
    beforeValue: any;
    get renderValue(): any;
    get placeholderText(): any;
    get options(): (false | {
        label: any;
        value: string;
        isDisabled: boolean | null | undefined;
    })[];
    /**
     * Render control for this component.
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @param {object} param1
     * @returns {React.ReactElement} JSX for the control
     */
    renderControl(breakpointProps: object, { isValid, labelId }?: object): React.ReactElement;
    getOptionLabel({ label }: {
        label: any;
    }): any;
    getOptionValue({ value }: {
        value: any;
    }): any;
}
/**
 * Renders a dropdown where the user can select one of the values. You specify the allowed values and the
 * action using props.
 */
export type DropdownSelectFieldPropTypes = typeof DropdownSelectField.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../../widgets/inputs/FieldComponent/FieldComponent_DEPRECATED";
