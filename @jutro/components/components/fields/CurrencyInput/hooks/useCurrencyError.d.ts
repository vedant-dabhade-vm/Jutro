import { CurrencyValue, ISOCurrencyCode } from '../types';
type useCurrencyErrorOptions = (availableCurrencies?: Array<ISOCurrencyCode>, value?: CurrencyValue, initialValue?: CurrencyValue) => void;
export declare const useCurrencyError: useCurrencyErrorOptions;
export {};
