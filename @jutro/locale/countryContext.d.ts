/// <reference types="react" />
export type CountryContextProps = {
    defaultCountryCode: string;
};
declare const CountryContext: import("react").Context<CountryContextProps>;
export declare const CountryContextProvider: import("react").Provider<CountryContextProps>;
export declare const CountryContextConsumer: import("react").Consumer<CountryContextProps>;
export default CountryContext;
