import React from 'react';
import type { InputRef } from '../../types';
export declare const DatePicker: React.ForwardRefExoticComponent<{
    initialValue?: import("../types").JutroDate | undefined;
    value?: import("../types").JutroDate | Partial<import("../types").JutroDate> | null | undefined;
    onChange?: import("../types").DateChangeEvent<import("../types").JutroDate | Partial<import("../types").JutroDate> | null, import("../types").DateChangeEventOptions> | undefined;
    displayFormat?: "vshort" | "short" | "long" | "abbreviated" | "full" | undefined;
    hideTodayButton?: boolean | undefined;
    minDate?: import("../types").JutroDate | undefined; /**
     * Allows to select label position.
     * @default 'top'
     */
    maxDate?: import("../types").JutroDate | undefined;
} & Omit<import("../types").BaseDatePickerProps, keyof {
    initialValue?: import("../types").JutroDate | undefined;
    value?: import("../types").JutroDate | Partial<import("../types").JutroDate> | null | undefined;
    onChange?: import("../types").DateChangeEvent<import("../types").JutroDate | Partial<import("../types").JutroDate> | null, import("../types").DateChangeEventOptions> | undefined;
    displayFormat?: "vshort" | "short" | "long" | "abbreviated" | "full" | undefined;
    hideTodayButton?: boolean | undefined;
    minDate?: import("../types").JutroDate | undefined; /**
     * Allows to select label position.
     * @default 'top'
     */
    maxDate?: import("../types").JutroDate | undefined;
}> & import("../../internal/FieldLabel/types").LabelProps & import("../../internal/FieldMessage/types").StateMessagesProps & {
    id?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    hideLabel?: boolean | undefined;
    required?: boolean | undefined;
    disabled?: boolean | undefined;
    displayOnly?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<InputRef>>;
