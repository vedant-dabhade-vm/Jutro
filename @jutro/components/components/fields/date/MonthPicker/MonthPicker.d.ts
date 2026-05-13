import React from 'react';
import type { InputRef } from '../../types';
export declare const MonthPicker: React.ForwardRefExoticComponent<{
    initialValue?: import("../types").JutroMonth | undefined;
    value?: Partial<import("../types").JutroMonth> | null | undefined;
    onChange?: import("../types").DateChangeEvent<Partial<import("../types").JutroMonth> | null, import("../types").DateChangeEventOptions> | undefined;
    displayFormat?: "vshort" | "short" | "long" | undefined;
    hideCurrentMonthButton?: boolean | undefined;
    minMonth?: import("../types").JutroMonth | undefined; /**
     * If true, the label is not visible. Default to false.
     * @default false
     */
    maxMonth?: import("../types").JutroMonth | undefined;
} & Omit<import("../types").BaseDatePickerProps, keyof {
    initialValue?: import("../types").JutroMonth | undefined;
    value?: Partial<import("../types").JutroMonth> | null | undefined;
    onChange?: import("../types").DateChangeEvent<Partial<import("../types").JutroMonth> | null, import("../types").DateChangeEventOptions> | undefined;
    displayFormat?: "vshort" | "short" | "long" | undefined;
    hideCurrentMonthButton?: boolean | undefined;
    minMonth?: import("../types").JutroMonth | undefined; /**
     * If true, the label is not visible. Default to false.
     * @default false
     */
    maxMonth?: import("../types").JutroMonth | undefined;
}> & import("../../internal/FieldLabel/types").LabelProps & import("../../internal/FieldMessage/types").StateMessagesProps & {
    id?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    hideLabel?: boolean | undefined;
    required?: boolean | undefined;
    disabled?: boolean | undefined;
    displayOnly?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<InputRef>>;
