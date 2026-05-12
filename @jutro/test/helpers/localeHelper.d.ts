type DateFormat = 'vshort' | 'vshortWithTime' | 'short' | 'shortWithTime' | 'abbreviated' | 'abbreviatedWithTime' | 'long' | 'longWithTime' | 'full' | 'fullWithTime' | 'time' | 'vShortMonthYear' | 'shortMonthYear' | 'longMonthYear' | 'year';
type DateValues = Partial<Record<DateFormat, string>>;
type NumberFormat = 'general';
type NumberValues = Partial<Record<NumberFormat, string>>;
type CurrencyFormat = 'usd' | 'jpy' | 'aud';
type CurrencyValues = Partial<Record<CurrencyFormat, string>>;
type CurrencyEditableValues = Partial<Record<CurrencyFormat, {
    value: string;
    code: string;
    hasCodeFirst: string;
}>>;
type LocaleInputValues = {
    date: {
        year: number;
        month: number;
        day: number;
        hour: number;
        minute: number;
    };
    number: number;
    currency: number;
    currencyEditable: number;
};
type LocaleOutputValues = {
    date: DateValues;
    number: NumberValues;
    currency: CurrencyValues;
    currencyEditable: CurrencyEditableValues;
};
type LocaleCategory = keyof LocaleOutputValues;
type LocalesData = Record<string, {
    [Category in LocaleCategory]?: LocaleOutputValues[Category];
}>;
type FilteredLocalesData<Category extends LocaleCategory> = Record<string, LocaleOutputValues[Category]>;
type Options = {
    excludeValues?: string[];
};
export declare const getLocaleValues: <Category extends keyof LocaleOutputValues>(localesData: LocalesData, category: Category, options?: Options) => FilteredLocalesData<Category>;
export declare const getByNodeMajor: <T>(values: Record<string, T>) => T;
/**
 * Returns locale data of given category for i18n tests for every supported locale
 * @param category one of "date", "number", "currency" or "currencyEditable"
 * @param options
 */
export declare const getLocaleTestData: <Category extends keyof LocaleOutputValues>(category: Category, options?: Options) => [LocaleInputValues[Category], FilteredLocalesData<Category>];
export {};
