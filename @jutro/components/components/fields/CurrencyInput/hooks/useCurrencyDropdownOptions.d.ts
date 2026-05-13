import { IntlShape } from '@jutro/locale';
type CurrencyOption = {
    displayName: string;
    code: string;
    symbol: string;
};
type UseCurrencyDropdownProps = {
    intl?: IntlShape;
    availableCurrencies?: string[];
};
export declare const useCurrencyDropdownOptions: ({ intl, availableCurrencies, }: UseCurrencyDropdownProps) => CurrencyOption[];
export {};
