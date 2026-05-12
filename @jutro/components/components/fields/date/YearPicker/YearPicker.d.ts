import React from 'react';
import type { InputRef } from '../../types';
export declare const YearPicker: React.ForwardRefExoticComponent<{
    initialValue?: import("../types").JutroYear | undefined;
    value?: Partial<import("../types").JutroYear> | null | undefined;
    onChange?: import("../types").DateChangeEvent<Partial<import("../types").JutroYear> | null, import("../types").DateChangeEventOptions> | undefined;
    hideCurrentYearButton?: boolean | undefined;
    minYear?: import("../types").JutroYear | undefined;
    maxYear?: import("../types").JutroYear | undefined;
} & Omit<import("../types").BaseDatePickerProps, keyof {
    initialValue?: import("../types").JutroYear | undefined;
    value?: Partial<import("../types").JutroYear> | null | undefined;
    onChange?: import("../types").DateChangeEvent<Partial<import("../types").JutroYear> | null, import("../types").DateChangeEventOptions> | undefined;
    hideCurrentYearButton?: boolean | undefined;
    minYear?: import("../types").JutroYear | undefined;
    maxYear?: import("../types").JutroYear | undefined;
}> & import("../../internal/FieldLabel/types").LabelProps & import("../../internal/FieldMessage/types").StateMessagesProps & {
    id?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    hideLabel?: boolean | undefined;
    required?: boolean | undefined;
    disabled?: boolean | undefined;
    displayOnly?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<InputRef>>;
