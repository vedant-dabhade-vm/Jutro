import React from 'react';
import { InputRef } from '../../types';
import type { DateChangeEventOptions, DateRangeValue, DateValue, JutroDate } from '../types';
type DateRangeRefs = {
    start: InputRef;
    end: InputRef;
};
export declare const DateRangePicker: React.ForwardRefExoticComponent<{
    initialValue?: {
        start?: DateValue | undefined;
        end?: DateValue | undefined;
    } | undefined;
    value?: DateRangeValue | undefined;
    onChange?: import("../types").DateChangeEvent<DateRangeValue, {
        start?: DateChangeEventOptions | undefined;
        end?: DateChangeEventOptions | undefined;
    }> | undefined;
    placeholder?: {
        start?: import("@jutro/prop-types").IntlMessageShape | undefined;
        end?: import("@jutro/prop-types").IntlMessageShape | undefined;
    } | undefined;
    displayFormat?: "vshort" | "short" | "long" | "abbreviated" | "full" | undefined;
    hideTodayButton?: boolean | undefined;
    minDate?: JutroDate | undefined;
    maxDate?: JutroDate | undefined;
    label: {
        start: import("@jutro/prop-types").IntlMessageShape;
        end: import("@jutro/prop-types").IntlMessageShape;
    };
    hideLabel?: {
        start?: boolean | undefined;
        end?: boolean | undefined;
    } | undefined;
    secondaryLabel?: {
        start?: import("@jutro/prop-types").IntlMessageShape | undefined;
        end?: import("@jutro/prop-types").IntlMessageShape | undefined;
    } | undefined;
    stateMessages?: {
        start?: import("../../internal/FieldMessage/types").StateMessages | undefined;
        end?: import("../../internal/FieldMessage/types").StateMessages | undefined;
    } | undefined;
    tooltip?: {
        start?: import("@jutro/prop-types").FieldsTooltipShape | undefined;
        end?: import("@jutro/prop-types").FieldsTooltipShape | undefined;
    } | undefined;
} & Omit<import("../internal/GenericDatePicker/types").GenericDatePickerProps, "value" | "label" | "id" | "onChange" | "tooltip" | "containerClassName" | "placeholder" | "secondaryLabel" | "hideLabel" | "maxDate" | "minDate" | "displayFormat" | "hideTodayButton" | "initialValue" | "variant" | "showMask" | "stateMessages" | "hideCurrentDateButton" | "forceFocus" | "messageClassName" | "iconLabel" | "onIconClick" | "iconRef"> & React.RefAttributes<DateRangeRefs>>;
export {};
