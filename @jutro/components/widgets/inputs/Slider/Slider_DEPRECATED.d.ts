/**
 * @typedef {typeof Slider.propTypes} SliderPropTypes
 * @extends FieldComponent<PropTypes.InferProps<SliderPropTypes>>
 */
export class SliderInternal extends FieldComponent<PropTypes.InferProps<any>> {
    static propTypes: {
        /**
         * Minimum available slider value
         */
        min: PropTypes.Validator<number>;
        /**
         * Maximum available slider value
         */
        max: PropTypes.Validator<number>;
        /**
         * Current slider value (to create a fully controlled component)
         */
        value: PropTypes.Validator<[PropTypes.Requireable<unknown>, PropTypes.Requireable<unknown>]>;
        /**
         * Initial slider value (to create an uncontrolled component)
         */
        defaultValue: PropTypes.Requireable<[PropTypes.Requireable<unknown>, PropTypes.Requireable<unknown>]>;
        /**
         * If true, displays the min and max values on either end of the slider
         */
        showIndicators: PropTypes.Requireable<boolean>;
        /**
         * Step between consecutive values
         */
        step: PropTypes.Requireable<number>;
        /**
         * If true, displays notches all along the slider
         */
        showNotches: PropTypes.Requireable<boolean>;
        /**
         * If true, displays the range selector
         */
        range: PropTypes.Requireable<boolean>;
        /**
         * Prop to specify minimum range size in case of range selection
         */
        minimumRange: PropTypes.Requireable<number>;
        /**
         * Prop to specify when handle tooltip should be visible
         * - `ondrag` - tooltip is visible only when user drags handle
         * - `onfocus` - tooltip is visible only when handle is focused
         * - `onblur` - tooltip is visible only when handle is blured
         * - `always` - tooltip is always visible
         */
        handleTooltip: PropTypes.Requireable<string>;
        /**
         * Callback when value change is completed (to create an uncontrolled component)
         */
        onUpdate: PropTypes.Requireable<(...args: any[]) => any>;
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
        showIndicators: boolean;
        range: boolean;
        handleTooltip: string;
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
    constructor(props: any); /**
     * Returns value
     * @returns {number | number[]}
     */
    noDeprecationWarnings: string;
    /**
     * Returns value
     * @returns {number | number[]}
     */
    get value(): number | number[];
    /**
     * Renders formatted number value
     * @param {number} value
     * @returns {React.ReactElement}
     */
    renderValue: (value: number) => React.ReactElement;
    /**
     * @param {[ number, number ]} range
     * @returns {React.ReactElement}
     */
    renderValueRange: ([start, end]: [number, number]) => React.ReactElement;
    renderControlReadOnly(breakpointProps: any): React.JSX.Element;
    /**
     * Handles value change
     * @param {number} value
     */
    onValueChanged: (value: number) => void;
    validateProps(): void;
    renderControl(breakpointProps: any, { labelId }: {
        labelId: any;
    }): React.JSX.Element;
    styles: {
        [className: string]: string;
    } | undefined;
}
export namespace SliderInternal {
    const displayName: string;
}
/**
 * @deprecated since v10.5.0
 */
export const Slider: any;
export type SliderPropTypes = typeof Slider.propTypes;
import PropTypes from "prop-types";
import { FieldComponent } from "../FieldComponent/FieldComponent_DEPRECATED";
import React from "react";
