import React from 'react';
import type { UseFieldCommonProps } from '../../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../../internal/InputGeneric/types';
export type JutroTime = {
    hour: number;
    minute: number;
};
export type TimeFormat = '12H' | '24H' | undefined;
export type Periods = {
    am: string;
    pm: string;
    position: 'left' | 'right';
};
export type OnChangeEvent = {
    target: {
        id: string;
        value: Nullable<JutroTime>;
    };
};
export type OnChangeOptions = {
    errorCode?: string;
} | undefined;
type TimePickerOwnProps = {
    /**
     * A string specifying a name for the input.
     */
    name?: string;
    /**
     * If true, component is rendered as required and label has asterisk
     * @default false
     */
    required?: boolean;
    /**
     * Value of the component. Takes precedence over intialValue. If passed, the component works in controlled mode.
     * The empty value is `null`.
     */
    value?: Nullable<JutroTime>;
    /**
     * Initial value of the component.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: Nullable<JutroTime>;
    /**
     * Callback fired when component value is changed.
     */
    onChange?: FieldOnChangeProp<OnChangeEvent, Nullable<JutroTime>, OnChangeOptions>;
    /**
     * A callback called after the component is blurred.
     */
    onBlur?: (event: React.FocusEvent) => void;
    /**
     * A callback called after the component is focused.
     */
    onFocus?: (event: React.FocusEvent) => void;
    /**
     * Min time that can be chosen.
     */
    minTime?: JutroTime;
    /**
     * Max time that can be chosen.
     */
    maxTime?: JutroTime;
    /**
     * Determine the time interval between options.
     * @default 30
     */
    interval?: number;
    /**
     * Switch to 12-hour clock (WARNING: This will apply to all locales)
     * @default false
     */
    timeFormat?: TimeFormat;
};
export type TimePickerProps = UseFieldCommonProps<AttributesProps & TimePickerOwnProps>;
export {};
