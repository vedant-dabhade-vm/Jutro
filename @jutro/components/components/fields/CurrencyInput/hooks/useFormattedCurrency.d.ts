type UseFormattedCurrencyProps = {
    currencyCode: string;
    currencyDisplay?: 'code' | 'symbol';
    value?: number | string | null;
    hideGrouping?: boolean;
};
type UseFormattedCurrencyResult = {
    startsWithCurrency: boolean;
    currencySymbol: string;
    displayOnlyValue?: string;
};
export declare const useFormattedCurrency: ({ currencyCode, currencyDisplay, value, hideGrouping, }: UseFormattedCurrencyProps) => UseFormattedCurrencyResult;
export {};
