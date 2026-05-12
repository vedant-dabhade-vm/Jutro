import type { InputHTMLAttributes } from 'react';
import { DropdownOnChangeEvent } from '../dropdowns/types';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
import { ISOCurrencyCodes } from './utils/currency.constants';
export type ISOCurrencyCode = (typeof ISOCurrencyCodes)[number];
export type CurrencyValue = {
    currency: ISOCurrencyCode;
    amount?: number | null;
} | null;
export type CurrencyCustomProps = {
    /**
     * Should currency display code like USD or symbol like $
     * @default 'symbol'
     */
    currencyDisplay?: 'code' | 'symbol';
    /**
     * List of ISO 4217 currency codes.
     * At least one currency needs to be defined in an array
     * The first currency will be used as a default one
     * @throws Will throw an error if currency code is invalid.
     */
    availableCurrencies: ISOCurrencyCode[];
    /**
     * If true it will hide intl currency value formatting on currency input
     * @default false
     */
    hideGrouping?: boolean;
    /**
     * If true, the label is not visible
     * @default false
     */
    hideLabel?: boolean;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     * @throws Will throw an error if currency code doesn't exist in `availableCurrencies`.
     */
    value?: CurrencyValue;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     * @throws Will throw an error if currency code doesn't exist in `availableCurrencies`.
     */
    initialValue?: CurrencyValue;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement> | DropdownOnChangeEvent<string | null> | React.KeyboardEvent<HTMLInputElement>, CurrencyValue>;
};
type OverriddenProps = keyof CurrencyCustomProps | keyof AttributesProps;
type InputNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type CurrencyInputProps = UseFieldCommonProps<AttributesProps & InputNativeProps & CurrencyCustomProps>;
export type CurrencyDisplayProps = {
    currencyCode: ISOCurrencyCode;
    currencyDisplay?: 'code' | 'symbol';
    availableCurrencies: ISOCurrencyCode[];
    onCurrencyChange?: (newCurrencyCode: ISOCurrencyCode) => void;
    dropdownTrigger: HTMLElement | null;
    fieldState?: 'error';
    rightAligned?: boolean;
    disabled?: boolean;
};
export {};
