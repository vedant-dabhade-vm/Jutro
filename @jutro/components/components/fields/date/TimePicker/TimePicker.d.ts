import React from 'react';
import { InputRef } from '../../types';
import { JutroTime, OnChangeEvent, OnChangeOptions } from './types';
export declare const TimePicker: React.ForwardRefExoticComponent<import("../../internal/InputGeneric/types").AttributesProps & {
    name?: string | undefined;
    required?: boolean | undefined;
    value?: Nullable<JutroTime> | undefined;
    initialValue?: Nullable<JutroTime> | undefined;
    onChange?: import("../../../..").FieldOnChangeProp<OnChangeEvent, Nullable<JutroTime>, OnChangeOptions> | undefined;
    onBlur?: ((event: React.FocusEvent<Element, Element>) => void) | undefined;
    onFocus?: ((event: React.FocusEvent<Element, Element>) => void) | undefined;
    minTime?: JutroTime | undefined;
    maxTime?: JutroTime | undefined;
    interval?: number | undefined;
    timeFormat?: import("./types").TimeFormat;
} & import("../../internal/FieldLabel/types").LabelProps & import("../../internal/FieldMessage/types").StateMessagesProps & {
    id?: string | undefined;
    placeholder?: import("@jutro/prop-types").IntlMessageShape | undefined;
    hideLabel?: boolean | undefined;
    required?: boolean | undefined;
    disabled?: boolean | undefined;
    displayOnly?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<InputRef>>;
