import React from 'react';
import type { InputRef } from '../../../types';
import type { DateValue } from '../../types';
export declare const GenericDatePicker: React.ForwardRefExoticComponent<{
    className?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    initialValue?: Partial<import("../../types").JutroDate> | undefined;
    value?: DateValue | undefined;
    onChange?: import("../../types").DateChangeEvent<DateValue, import("../../types").DateChangeEventOptions> | undefined;
    onFocus?: React.FocusEventHandler<HTMLInputElement> | undefined;
    onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined;
} & {
    'data-testid'?: string | undefined;
} & import("../../../internal/FieldLabel/types").LabelProps & import("../../../internal/FieldMessage/types").StateMessagesProps & {
    id?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    hideLabel?: boolean | undefined;
    required?: boolean | undefined;
    disabled?: boolean | undefined;
    displayOnly?: boolean | undefined;
    readOnly?: boolean | undefined;
} & import("./types").GenericDatePickerOwnProps & React.RefAttributes<InputRef>>;
