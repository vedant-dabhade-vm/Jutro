/**
 * Renders a "switch" with a label. Holds a value of `true` or `false`.
 * @typedef {typeof SwitchFieldInternal.propTypes} SwitchFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<SwitchFieldPropTypes>>
 */
export class SwitchFieldInternal extends FieldComponent<PropTypes.InferProps<{
    /**
     * Boolean or string value
     */
    value: PropTypes.Requireable<NonNullable<string | boolean | null | undefined>>;
    /**
     * Default value
     */
    defaultValue: PropTypes.Requireable<NonNullable<string | boolean | null | undefined>>;
    /**
     * If true, splits the label and control as far apart as possible.
     */
    fullWidth: PropTypes.Requireable<boolean>;
    /**
     *  Node to render when checkbox is selected, as processed by the `MetadataContent` component (metadata 3.0)
     */
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Children to render when checkbox is selected (metadata 3.0)
     */
    detailElement: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Sets the position of the label
     */
    labelPosition: PropTypes.Requireable<string>;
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
         * Boolean or string value
         */
        value: PropTypes.Requireable<NonNullable<string | boolean | null | undefined>>;
        /**
         * Default value
         */
        defaultValue: PropTypes.Requireable<NonNullable<string | boolean | null | undefined>>;
        /**
         * If true, splits the label and control as far apart as possible.
         */
        fullWidth: PropTypes.Requireable<boolean>;
        /**
         *  Node to render when checkbox is selected, as processed by the `MetadataContent` component (metadata 3.0)
         */
        children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        /**
         * Children to render when checkbox is selected (metadata 3.0)
         */
        detailElement: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        /**
         * Sets the position of the label
         */
        labelPosition: PropTypes.Requireable<string>;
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
        labelPosition: string;
        phone: {
            labelPosition: string;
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
        dataType: string;
    };
    constructor(props: any);
    noDeprecationWarnings: string;
    inputRef: React.RefObject<any>;
    /**
     * Custom change handler for `checkbox` element. Uses `notifyChange` to invoke onValueChange callback
     *
     * @param {object} event
     */
    handleCheckChange: (event: object) => void;
    /**
     * Custom change handler for `checkbox` element. Uses `notifyChange` to invoke onValueChange callback
     *
     * @param {object} event
     */
    handleKeyPress: (event: object) => void;
    /**
     * Handles the click on the switch button and focuses the invisible input element
     *
     * @param {Event} event
     */
    handleClick: (event: Event) => void;
    /**
     * Checks if component state allows for a change to be propagated ei. disabled and readOnly are set to false
     *
     * @returns {boolean|boolean}
     */
    isValueChangeAllowed: () => boolean | boolean;
    /**
     * Controls toggling values of the switch button
     *
     * @param {Event} event
     */
    toggleValue: (event: Event) => void;
    renderControlReadOnly(breakpointProps: any, theme: any): React.ReactElement<any, string | React.JSXElementConstructor<any>>;
    renderLabel(): null;
    /**
     * Render control for this component.
     *
     * @param {object} breakpointProps - breakpoint-specific props
     * @returns {React.ReactElement} JSX for the control
     */
    renderControl(breakpointProps: object): React.ReactElement;
}
export namespace SwitchFieldInternal {
    const displayName: string;
}
/**
 * Renders a "switch" with a label. Holds a value of `true` or `false`.
 * @typedef {typeof SwitchFieldInternal.propTypes} SwitchFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<SwitchFieldPropTypes>>
 *
 * @deprecated since v10.5.0
 */
export const SwitchField: typeof SwitchFieldInternal;
/**
 * Renders a "switch" with a label. Holds a value of `true` or `false`.
 */
export type SwitchFieldPropTypes = typeof SwitchFieldInternal.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../FieldComponent/FieldComponent_DEPRECATED";
