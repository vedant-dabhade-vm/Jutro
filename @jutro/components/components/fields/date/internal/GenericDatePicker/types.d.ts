/// <reference types="react" />
import type { DateFormats, IntlMessageShape } from '@jutro/prop-types';
import type { UseFieldCommonProps } from '../../../internal/FieldLayout/types';
import type { BaseDatePickerProps, DateValue, Variant } from '../../types';
export type GenericDatePickerOwnProps = {
    variant: Variant;
    containerClassName?: string;
    messageClassName?: string;
    iconLabel: IntlMessageShape;
    onIconClick?: () => void;
    minDate?: DateValue;
    maxDate?: DateValue;
    displayFormat?: DateFormats;
    hideCurrentDateButton?: boolean;
    forceFocus?: boolean;
    showMask?: boolean;
    iconRef?: React.MutableRefObject<HTMLButtonElement | null>;
};
export type GenericDatePickerProps = UseFieldCommonProps<BaseDatePickerProps> & GenericDatePickerOwnProps;
