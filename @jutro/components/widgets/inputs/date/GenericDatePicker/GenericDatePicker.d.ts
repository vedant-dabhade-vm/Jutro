import React from 'react';
import DatePicker from 'react-datepicker';
import type { InputHTMLAttributes, ReactNode } from 'react';
import type { ReactDatePickerProps } from 'react-datepicker';
import { IntlMessageShape } from '@jutro/prop-types';
import type { FormMessagesType, RegisterValidationType } from '@jutro/validation/internal';
import { CustomHeaderProps } from './Header';
export type GenericDatePickerProps = Omit<ReactDatePickerProps, 'renderCustomHeader' | 'dateFormat' | 'timeFormat' | 'open'> & {
    inputFormat?: string | string[];
    todayButtonText?: IntlMessageShape;
    name?: string;
    openWithIconOnly?: boolean;
    showCalendar?: boolean;
    icon?: string | null;
    containerClassName?: string;
    labelId?: string;
    isValid?: boolean;
    validationMessages?: FormMessagesType;
    registerValidation?: RegisterValidationType;
    renderCustomHeader?: (props: CustomHeaderProps) => ReactNode;
    hideTodayButton?: boolean;
    testId?: string;
    customInputProps?: InputHTMLAttributes<HTMLInputElement>;
    showMask?: boolean;
    noMask?: boolean;
};
export declare const GenericDatePicker: React.ForwardRefExoticComponent<GenericDatePickerProps & {
    ref?: React.Ref<DatePicker>;
}>;
