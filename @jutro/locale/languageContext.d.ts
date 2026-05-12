/// <reference types="react" />
export type LanguageContextProps = {
    availableLanguages: Array<string>;
    language: string;
    languageOnChangeCallback?: (value: string) => void;
};
declare const LanguageContext: import("react").Context<LanguageContextProps>;
export declare const useLanguage: () => LanguageContextProps;
export declare const LanguageContextProvider: import("react").Provider<LanguageContextProps>;
export declare const LanguageContextConsumer: import("react").Consumer<LanguageContextProps>;
export default LanguageContext;
