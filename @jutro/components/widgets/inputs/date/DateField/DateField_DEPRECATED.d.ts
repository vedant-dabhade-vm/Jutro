import React, { WeakValidationMap } from 'react';
import PropTypes from 'prop-types';
import { DateFormats, StringPropValidationShape } from '@jutro/prop-types';
import { DateFieldProps } from '../types';
import { DateFieldInternal } from './DateFieldInternal';
export declare const dateFormatTypes: readonly ["vshort", "short", "long", "abbreviated", "full"];
export declare const popperPlacementPositions: readonly ["auto", "auto-end", "bottom", "bottom-end", "bottom-start", "left", "left-end", "left-start", "right", "right-end", "right-start", "top", "top-end", "top-start"];
export declare const dateFieldPropTypes: WeakValidationMap<DateFieldProps>;
/**
 * Allows the user to either type or select a date. Displays them according to locale settings.
 * Valid format for manual input is ISO YYYY-MM-DD or MM/DD/YYYY. The time part (for the date and time
 * field) should be appended to the date and follow ISO standard. For example: 2020-05-03T:10:30.
 * Note that time values are assumed to be in client time zone. Unless time zone is explicitly
 * provided through manual input (as per ISO format). Date only input treats dates as UTC dates.
 */
export declare const DateFieldWrapped: React.ForwardRefExoticComponent<Omit<Partial<import("../GenericDatePicker/GenericDatePicker").GenericDatePickerProps>, "defaultValue" | "name" | "value" | "label" | "path" | "className" | "id" | "children" | "onFocus" | "onBlur" | "tooltip" | "icon" | "visible" | "disabled" | "model" | "messageProps" | "controlClassName" | "placeholder" | "startDate" | "endDate" | "secondaryLabel" | "inputFormat" | "maxYear" | "todayButtonText" | "layout" | "secondaryLabelId" | "required" | "schemaRequired" | "readOnly" | "nullable" | "onValueChange" | "onValidationChange" | "showErrors" | "showRequired" | "showOptional" | "validationMessages" | "hideLabel" | "contentContainerClassName" | "labelClassName" | "secondaryLabelClassName" | "labelContainerClassName" | "showValidationIcon" | "dataPath" | "validator" | "requiredFieldValidationMessage" | "successMessage" | "labelPosition" | "phone" | "phoneWide" | "tablet" | "inputType" | "testId" | "registerValidation" | "enableMultipleValidation" | "validateOnUnmount" | "dataType" | "maxDate" | "minDate" | "minYear" | "popperPlacement" | "displayFormat" | "theme" | "isInitiallyOpen" | "showCalendar" | "noMask" | "errorMessage" | "autoComplete" | "selectsEnd" | "selectsStart"> & Omit<import("../../FieldComponent/types").FieldComponentProps, "autoTrim"> & Omit<PropTypes.InferPropsInner<Pick<{
    icon: PropTypes.Requireable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>;
    iconPosition: PropTypes.Requireable<string>;
    disabled: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}, never>> & Partial<PropTypes.InferPropsInner<Pick<{
    icon: PropTypes.Requireable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>;
    iconPosition: PropTypes.Requireable<string>;
    disabled: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}, "className" | "children" | "icon" | "disabled" | "iconPosition">>>, "iconPosition"> & {
    id?: string | undefined;
    todayButtonText?: import("@jutro/prop-types").IntlMessageShape | undefined;
    maxDate?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    minDate?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    maxYear?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    minYear?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    value?: import("@jutro/prop-types").DateValueShape | undefined;
    dataType?: import("@jutro/prop-types").DataTypeShapeWithDateTime | undefined;
    autoComplete?: boolean | undefined;
    popperPlacement?: import("@popperjs/core").Placement | undefined;
    inputFormat?: StringPropValidationShape | undefined;
    displayFormat?: DateFormats | undefined;
    theme?: Record<string, unknown> | undefined;
    isInitiallyOpen?: boolean | undefined;
    showCalendar?: boolean | undefined;
    name?: string | undefined;
    errorMessage?: {
        [x: string]: import("@jutro/prop-types").IntlMessageShape | import("@jutro/prop-types").ValidationMessageShapeType;
    } | undefined;
    noMask?: boolean | undefined;
    startDate?: import("@jutro/prop-types").DateValueShape | undefined;
    endDate?: import("@jutro/prop-types").DateValueShape | undefined;
    selectsStart?: boolean | undefined;
    selectsEnd?: boolean | undefined;
} & React.RefAttributes<DateFieldInternal>>;
/**
 * @deprecated since v10.5.0
 */
export declare const DateField: React.ForwardRefExoticComponent<Omit<Partial<import("../GenericDatePicker/GenericDatePicker").GenericDatePickerProps>, "defaultValue" | "name" | "value" | "label" | "path" | "className" | "id" | "children" | "onFocus" | "onBlur" | "tooltip" | "icon" | "visible" | "disabled" | "model" | "messageProps" | "controlClassName" | "placeholder" | "startDate" | "endDate" | "secondaryLabel" | "inputFormat" | "maxYear" | "todayButtonText" | "layout" | "secondaryLabelId" | "required" | "schemaRequired" | "readOnly" | "nullable" | "onValueChange" | "onValidationChange" | "showErrors" | "showRequired" | "showOptional" | "validationMessages" | "hideLabel" | "contentContainerClassName" | "labelClassName" | "secondaryLabelClassName" | "labelContainerClassName" | "showValidationIcon" | "dataPath" | "validator" | "requiredFieldValidationMessage" | "successMessage" | "labelPosition" | "phone" | "phoneWide" | "tablet" | "inputType" | "testId" | "registerValidation" | "enableMultipleValidation" | "validateOnUnmount" | "dataType" | "maxDate" | "minDate" | "minYear" | "popperPlacement" | "displayFormat" | "theme" | "isInitiallyOpen" | "showCalendar" | "noMask" | "errorMessage" | "autoComplete" | "selectsEnd" | "selectsStart"> & Omit<import("../../FieldComponent/types").FieldComponentProps, "autoTrim"> & Omit<PropTypes.InferPropsInner<Pick<{
    icon: PropTypes.Requireable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>;
    iconPosition: PropTypes.Requireable<string>;
    disabled: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}, never>> & Partial<PropTypes.InferPropsInner<Pick<{
    icon: PropTypes.Requireable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>;
    iconPosition: PropTypes.Requireable<string>;
    disabled: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}, "className" | "children" | "icon" | "disabled" | "iconPosition">>>, "iconPosition"> & {
    id?: string | undefined;
    todayButtonText?: import("@jutro/prop-types").IntlMessageShape | undefined;
    maxDate?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    minDate?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    maxYear?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    minYear?: import("@jutro/prop-types").DatePropValidationShape | undefined;
    value?: import("@jutro/prop-types").DateValueShape | undefined;
    dataType?: import("@jutro/prop-types").DataTypeShapeWithDateTime | undefined;
    autoComplete?: boolean | undefined;
    popperPlacement?: import("@popperjs/core").Placement | undefined;
    inputFormat?: StringPropValidationShape | undefined;
    displayFormat?: DateFormats | undefined;
    theme?: Record<string, unknown> | undefined;
    isInitiallyOpen?: boolean | undefined;
    showCalendar?: boolean | undefined;
    name?: string | undefined;
    errorMessage?: {
        [x: string]: import("@jutro/prop-types").IntlMessageShape | import("@jutro/prop-types").ValidationMessageShapeType;
    } | undefined;
    noMask?: boolean | undefined;
    startDate?: import("@jutro/prop-types").DateValueShape | undefined;
    endDate?: import("@jutro/prop-types").DateValueShape | undefined;
    selectsStart?: boolean | undefined;
    selectsEnd?: boolean | undefined;
} & React.RefAttributes<DateFieldInternal>>;
