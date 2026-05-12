/// <reference types="react" />
export type CurrencyContextProps = {
    defaultCurrency: string;
};
declare const CurrencyContext: import("react").Context<CurrencyContextProps>;
export declare const CurrencyContextProvider: import("react").Provider<CurrencyContextProps>;
export declare const CurrencyContextConsumer: import("react").Consumer<CurrencyContextProps>;
export default CurrencyContext;
