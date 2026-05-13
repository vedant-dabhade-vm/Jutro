/**
 * Renders buttons that allow you to toggle between the available values.
 * @typedef {typeof ToggleFieldInternal.propTypes} ToggleFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<ToggleFieldPropTypes>>
 */
export class ToggleFieldInternal extends FieldComponent<PropTypes.InferProps<{
    /**
     * Boolean, object, or string value
     */
    value: React.Requireable<import("@jutro/prop-types/src/availableValuePropTypes").DefaultAvailableValuePropType>;
    /**
     * Default value
     */
    defaultValue: React.Requireable<import("@jutro/prop-types/src/availableValuePropTypes").DefaultAvailableValuePropType>;
    /**
     * Format of the value
     */
    dataType: React.Requireable<string>;
    /**
     * Array of choice objects to display; choice objects contain `code` and `name`; if not provided, default 'Yes'/'No' is used
     */
    availableValues: PropTypes.Requireable<(import("@jutro/prop-types").AvailableValueObjectShape | null | undefined)[]>;
    /**
     * Node to render when the "other" value is selected
     */
    detailElement: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Animation passed to AnimationGroup
     */
    animation: PropTypes.Requireable<string>;
    /**
     * Wrapped children to be rendered when the value prop is set to true
     */
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Aria labels for buttons
     */
    buttonAriaLabels: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
    id: PropTypes.Validator<string>;
    label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabelId: PropTypes.Requireable<string>;
    tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>; /**
     * Do not call onFocus/onBlur when we're switching between ToggleButtons.
     *
     * This looks hacky, but since we'll be reimplementing the toggle button soon, it will do for now.
     */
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
         * Boolean, object, or string value
         */
        value: React.Requireable<import("@jutro/prop-types/src/availableValuePropTypes").DefaultAvailableValuePropType>;
        /**
         * Default value
         */
        defaultValue: React.Requireable<import("@jutro/prop-types/src/availableValuePropTypes").DefaultAvailableValuePropType>;
        /**
         * Format of the value
         */
        dataType: React.Requireable<string>;
        /**
         * Array of choice objects to display; choice objects contain `code` and `name`; if not provided, default 'Yes'/'No' is used
         */
        availableValues: PropTypes.Requireable<(import("@jutro/prop-types").AvailableValueObjectShape | null | undefined)[]>;
        /**
         * Node to render when the "other" value is selected
         */
        detailElement: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        /**
         * Animation passed to AnimationGroup
         */
        animation: PropTypes.Requireable<string>;
        /**
         * Wrapped children to be rendered when the value prop is set to true
         */
        children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        /**
         * Aria labels for buttons
         */
        buttonAriaLabels: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
        id: PropTypes.Validator<string>;
        label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabelId: PropTypes.Requireable<string>;
        tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>; /**
         * Do not call onFocus/onBlur when we're switching between ToggleButtons.
         *
         * This looks hacky, but since we'll be reimplementing the toggle button soon, it will do for now.
         */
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
        availableValues: {
            code: string;
            name: {
                id: string;
                defaultMessage: string;
            };
        }[];
        dataType: string;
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
    constructor(props: any);
    noDeprecationWarnings: string;
    /**
     * Custom change handler for `button` element. Uses `notifyChange` to invoke onValueChange callback
     *
     * @param {object} evt - React event wrapper
     */
    handleButtonClick: (evt: object) => void;
    /**
     * Creates a button element
     *
     * @param {object} option - object that contains the value for the button
     * @param {object} styleClasses - class name object of button styles
     * @param {object} activeStyle - class name object of button active styles
     * @returns {Element} - a button element
     */
    renderButton(option: object, styleClasses: object, activeStyle: object, activeKeypress: any, uniqueId: any, ariaLabel: any): Element;
    translateObjectValue: (targetValue: any) => import("@jutro/prop-types").AvailableValuesIdDisplayNameObject | import("@jutro/prop-types").AvailableValuesCodeNameObject | {
        id: any;
        displayName: any;
        code?: undefined;
        name?: undefined;
    } | {
        code: any;
        name: any;
        id?: undefined;
        displayName?: undefined;
    } | null | undefined;
    /**
     * Render control for this component.
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @returns {React.ReactElement} JSX for the control
     */
    renderControl(breakpointProps: object): React.ReactElement;
}
export namespace ToggleFieldInternal {
    const displayName: string;
}
/**
 * Renders buttons that allow you to toggle between the available values.
 * @typedef {typeof ToggleFieldInternal.propTypes} ToggleFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<ToggleFieldPropTypes>>
 * @deprecated since v10.5.0
 */
export const ToggleField: typeof ToggleFieldInternal;
/**
 * Renders buttons that allow you to toggle between the available values.
 */
export type ToggleFieldPropTypes = typeof ToggleFieldInternal.propTypes;
import React from "react";
import PropTypes from "prop-types";
import { FieldComponent } from "../FieldComponent/FieldComponent_DEPRECATED";
