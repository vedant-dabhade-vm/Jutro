import React from 'react';
import { CurrencyValue, ISOCurrencyCode } from '../CurrencyInput/types';
type OnChangeEvent = React.ChangeEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>;
type UseFormattedValueOptions = {
    formatter: (value: string | number | null | undefined, options?: any) => string;
    maximumFractionDigits: number;
    minimumFractionDigits?: number;
    useGrouping: boolean;
    isFocused: boolean;
    value?: string | number | null;
    onChange: ((event: OnChangeEvent, parsedValue: number | null) => void) | ((event: OnChangeEvent, parsedValue: CurrencyValue) => void);
    currencyCode?: ISOCurrencyCode;
};
type UseFormattedValueReturnType = {
    inputValue: string;
    onInputChange: (event: OnChangeEvent) => void;
    decimalSeparator: string;
    thousandsSeparator: string;
    updateValue: (event: OnChangeEvent, step: number | undefined, operation: 'increment' | 'decrement', min?: number, max?: number) => void;
};
export declare const useFormattedValue: (options: UseFormattedValueOptions) => UseFormattedValueReturnType;
export {};
